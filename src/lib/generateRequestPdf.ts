import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "fs";
import path from "path";

export interface RequestPdfPayload {
  reference: string;
  createdAt: string;
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  serviceName: string;
  needDesc: string;
}

function sanitizeWinAnsi(input: string): string {
  return (input || "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2013|\u2014/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\xFF]/g, " ");
}

function wrapText(
  text: string,
  font: any,
  fontSize: number,
  maxWidth: number
): string[] {
  const clean = sanitizeWinAnsi(text).replace(/\r\n/g, "\n");
  const paragraphs = clean.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let currentLine = words[0];
    for (let i = 1; i < words.length; i++) {
      const testLine = `${currentLine} ${words[i]}`;
      if (font.widthOfTextAtSize(testLine, fontSize) <= maxWidth) {
        currentLine = testLine;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    lines.push(currentLine);
  }
  return lines;
}

export async function generateRequestPdf(
  payload: RequestPdfPayload
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Palette matching DIM site
  const ink = rgb(0.035, 0.035, 0.043); // #09090B
  const muted = rgb(0.44, 0.44, 0.48); // #71717A
  const border = rgb(0.894, 0.894, 0.906); // #E4E4E7
  const surface = rgb(0.96, 0.96, 0.97); // #F5F5F7
  const white = rgb(1, 1, 1);

  const dimBlue = rgb(0.078, 0.196, 1); // #1432FF
  const dimPurple = rgb(0.56, 0.07, 0.9); // #8F12E6
  const dimPink = rgb(0.949, 0, 0.651); // #F200A6

  // White page background
  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: white,
  });

  // Top 3-segment Brand Gradient Bar (#1432FF -> #8F12E6 -> #F200A6)
  const barHeight = 8;
  const segW = width / 3;
  page.drawRectangle({
    x: 0,
    y: height - barHeight,
    width: segW + 1,
    height: barHeight,
    color: dimBlue,
  });
  page.drawRectangle({
    x: segW,
    y: height - barHeight,
    width: segW + 1,
    height: barHeight,
    color: dimPurple,
  });
  page.drawRectangle({
    x: segW * 2,
    y: height - barHeight,
    width: segW + 1,
    height: barHeight,
    color: dimPink,
  });

  const margin = 44;
  const contentW = width - margin * 2;
  let cursorY = height - 48;

  // Header: Official DIM Logo (untouched) + Agency Title + Ref Badge
  try {
    const logoPath = path.join(process.cwd(), "public", "brand", "logo-dim.jpg");
    if (fs.existsSync(logoPath)) {
      const logoBytes = fs.readFileSync(logoPath);
      const logoImg = await pdfDoc.embedJpg(logoBytes);
      page.drawImage(logoImg, {
        x: margin,
        y: cursorY - 46,
        width: 50,
        height: 50,
      });
    }
  } catch {
    // Fallback badge if logo missing
    page.drawRectangle({
      x: margin,
      y: cursorY - 46,
      width: 50,
      height: 50,
      color: ink,
    });
  }

  page.drawText("DIGITAL INFLUENCE MARKETING", {
    x: margin + 64,
    y: cursorY - 14,
    size: 13,
    font: fontBold,
    color: ink,
  });
  page.drawText("FICHE DEMANDE PROJET", {
    x: margin + 64,
    y: cursorY - 32,
    size: 10,
    font: fontBold,
    color: dimPink,
  });

  // Reference & Date pill on the right
  const refText = sanitizeWinAnsi(`REF #${payload.reference}`);
  const refW = fontBold.widthOfTextAtSize(refText, 9) + 20;
  page.drawRectangle({
    x: width - margin - refW,
    y: cursorY - 24,
    width: refW,
    height: 24,
    color: ink,
  });
  page.drawText(refText, {
    x: width - margin - refW + 10,
    y: cursorY - 15,
    size: 9,
    font: fontBold,
    color: white,
  });

  page.drawText(sanitizeWinAnsi(payload.createdAt), {
    x: width - margin - fontRegular.widthOfTextAtSize(sanitizeWinAnsi(payload.createdAt), 8.5),
    y: cursorY - 39,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  cursorY -= 72;

  // Horizontal divider
  page.drawRectangle({
    x: margin,
    y: cursorY,
    width: contentW,
    height: 1.5,
    color: border,
  });

  cursorY -= 38;

  // Monumental Title Block
  page.drawText("NOUVEAU PROJET.", {
    x: margin,
    y: cursorY,
    size: 28,
    font: fontBold,
    color: ink,
  });

  cursorY -= 24;

  // Selected Service Pill Box (dark obsidian highlight)
  const srvTitle = sanitizeWinAnsi(payload.serviceName || "Demande generale");
  const srvLines = wrapText(srvTitle, fontBold, 12, contentW - 36);
  const srvBoxH = Math.max(46, srvLines.length * 16 + 26);

  page.drawRectangle({
    x: margin,
    y: cursorY - srvBoxH,
    width: contentW,
    height: srvBoxH,
    color: ink,
  });
  // Left accent bar inside service box
  page.drawRectangle({
    x: margin,
    y: cursorY - srvBoxH,
    width: 5,
    height: srvBoxH,
    color: dimPink,
  });

  page.drawText("PRESTATION DEMANDEE", {
    x: margin + 18,
    y: cursorY - 16,
    size: 7.5,
    font: fontBold,
    color: rgb(0.75, 0.75, 0.8),
  });

  let srvLineY = cursorY - 33;
  for (const line of srvLines) {
    page.drawText(line, {
      x: margin + 18,
      y: srvLineY,
      size: 12,
      font: fontBold,
      color: white,
    });
    srvLineY -= 16;
  }

  cursorY -= srvBoxH + 22;

  // 2x2 Grid of Equal Client Info Boxes
  const colGap = 14;
  const colW = (contentW - colGap) / 2;
  const boxH = 60;

  const clientBoxes = [
    { label: "NOM COMPLET", value: payload.fullName },
    { label: "ENTREPRISE", value: payload.company?.trim() || "Particulier / N/A" },
    { label: "ADRESSE E-MAIL", value: payload.email },
    { label: "WHATSAPP / TELEPHONE", value: payload.phone },
  ];

  for (let i = 0; i < clientBoxes.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = margin + col * (colW + colGap);
    const by = cursorY - row * (boxH + 14) - boxH;

    page.drawRectangle({
      x: bx,
      y: by,
      width: colW,
      height: boxH,
      color: surface,
      borderColor: border,
      borderWidth: 1,
    });

    page.drawText(clientBoxes[i].label, {
      x: bx + 14,
      y: by + boxH - 18,
      size: 7.5,
      font: fontBold,
      color: dimBlue,
    });

    const valLines = wrapText(clientBoxes[i].value, fontBold, 11, colW - 28);
    page.drawText(valLines[0] || "", {
      x: bx + 14,
      y: by + boxH - 38,
      size: 11,
      font: fontBold,
      color: ink,
    });
  }

  cursorY -= boxH * 2 + 14 + 24;

  // Need / Objective Box
  const needLines = wrapText(payload.needDesc, fontRegular, 10.5, contentW - 32);
  const maxVisibleLines = Math.min(needLines.length, 14);
  const needBoxH = Math.max(120, maxVisibleLines * 16 + 44);

  page.drawRectangle({
    x: margin,
    y: cursorY - needBoxH,
    width: contentW,
    height: needBoxH,
    color: white,
    borderColor: ink,
    borderWidth: 1.5,
  });

  page.drawText("OBJECTIF & DESCRIPTION DU PROJET", {
    x: margin + 16,
    y: cursorY - 20,
    size: 8,
    font: fontBold,
    color: dimPink,
  });

  let textY = cursorY - 40;
  for (let i = 0; i < maxVisibleLines; i++) {
    page.drawText(needLines[i], {
      x: margin + 16,
      y: textY,
      size: 10.5,
      font: fontRegular,
      color: ink,
    });
    textY -= 16;
  }

  // Footer strip
  const footerY = 48;
  page.drawRectangle({
    x: margin,
    y: footerY + 20,
    width: contentW,
    height: 1.5,
    color: border,
  });

  page.drawText("DIGITAL INFLUENCE MARKETING (DIM)", {
    x: margin,
    y: footerY,
    size: 9,
    font: fontBold,
    color: ink,
  });

  const contacts = "WhatsApp: +228 96065418  |  Tel: +228 79652929  |  dimagncy82@gmail.com";
  page.drawText(contacts, {
    x: width - margin - fontRegular.widthOfTextAtSize(contacts, 8.5),
    y: footerY,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  return pdfDoc.save();
}

