import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateRequestPdf } from "@/lib/generateRequestPdf";
import { SITE_SETTINGS } from "@/data/dim-data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, company, email, phone, serviceName, needDesc, website } = body;

    // Invisible honeypot anti-spam check
    if (website && String(website).trim().length > 0) {
      return NextResponse.json({ success: true, reference: "OK" }, { status: 200 });
    }

    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json({ error: "Le nom complet est requis." }, { status: 400 });
    }
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Une adresse e-mail valide est requise." }, { status: 400 });
    }
    if (!phone || typeof phone !== "string" || phone.trim().length < 6) {
      return NextResponse.json({ error: "Un numéro WhatsApp ou téléphone valide est requis." }, { status: 400 });
    }
    if (!needDesc || typeof needDesc !== "string" || needDesc.trim().length < 5) {
      return NextResponse.json({ error: "La description du besoin est requise." }, { status: 400 });
    }

    const now = new Date();
    const reference = `DIM-${now.getFullYear().toString().slice(-2)}${String(
      now.getMonth() + 1
    ).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const createdAt = new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);

    const cleanName = fullName.trim();
    const cleanCompany = company ? String(company).trim() : "";
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanService = serviceName ? String(serviceName).trim() : "Nouveau Projet DIM";
    const cleanNeed = needDesc.trim();

    // Generate DIM-branded A4 PDF document
    const pdfBytes = await generateRequestPdf({
      reference,
      createdAt,
      fullName: cleanName,
      company: cleanCompany,
      email: cleanEmail,
      phone: cleanPhone,
      serviceName: cleanService,
      needDesc: cleanNeed,
    });

    const pdfBuffer = Buffer.from(pdfBytes);
    const slugName = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 24);
    const fileName = `Fiche-Projet-DIM-${slugName || reference}.pdf`;

    // Send email with attached PDF if SMTP credentials are configured
    let emailSent = false;
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT || 465),
          secure: Number(process.env.SMTP_PORT || 465) === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"DIM Site Web" <${smtpUser}>`,
          to: SITE_SETTINGS.email,
          replyTo: cleanEmail,
          subject: `[DIM · ${reference}] ${cleanService} — ${cleanName}`,
          text: `Nouvelle demande reçue (${reference})\n\nPrestation : ${cleanService}\nNom : ${cleanName}\nEntreprise : ${cleanCompany || "N/A"}\nEmail : ${cleanEmail}\nWhatsApp/Tél : ${cleanPhone}\n\nObjectif :\n${cleanNeed}`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #E4E4E7;border-radius:16px;overflow:hidden;color:#09090B;">
              <div style="height:6px;background:linear-gradient(135deg,#1432FF,#8F12E6,#F200A6);"></div>
              <div style="padding:28px;">
                <p style="font-size:12px;font-weight:700;letter-spacing:1.5px;color:#F200A6;margin:0 0 6px;">NOUVEAU PROJET · ${reference}</p>
                <h2 style="margin:0 0 18px;font-size:22px;">${cleanService}</h2>
                <table style="width:100%;border-collapse:collapse;font-size:14px;">
                  <tr><td style="padding:8px 0;color:#71717A;width:130px;">Nom</td><td style="padding:8px 0;font-weight:700;">${cleanName}</td></tr>
                  <tr><td style="padding:8px 0;color:#71717A;">Entreprise</td><td style="padding:8px 0;font-weight:700;">${cleanCompany || "N/A"}</td></tr>
                  <tr><td style="padding:8px 0;color:#71717A;">Email</td><td style="padding:8px 0;font-weight:700;">${cleanEmail}</td></tr>
                  <tr><td style="padding:8px 0;color:#71717A;">WhatsApp / Tél</td><td style="padding:8px 0;font-weight:700;">${cleanPhone}</td></tr>
                </table>
                <div style="margin-top:18px;padding:16px;background:#F5F5F7;border-radius:12px;">
                  <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#1432FF;">OBJECTIF DU PROJET</p>
                  <p style="margin:0;white-space:pre-line;line-height:1.5;">${cleanNeed}</p>
                </div>
              </div>
            </div>
          `,
          attachments: [
            {
              filename: fileName,
              content: pdfBuffer,
              contentType: "application/pdf",
            },
          ],
        });
        emailSent = true;
      } catch (mailErr) {
        console.error("SMTP sendMail error:", mailErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        reference,
        fileName,
        pdfBase64: pdfBuffer.toString("base64"),
        emailSent,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Error generating request document:", err);
    return NextResponse.json(
      { error: "Erreur lors de la génération du document." },
      { status: 500 }
    );
  }
}
