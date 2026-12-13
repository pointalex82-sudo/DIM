export function base64ToPdfFile(base64: string, fileName: string): File {
  const byteChars = atob(base64);
  const byteNumbers = new Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i++) {
    byteNumbers[i] = byteChars.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  return new File([byteArray], fileName, { type: "application/pdf" });
}

export function downloadPdfFile(base64: string, fileName: string) {
  const file = base64ToPdfFile(base64, fileName);
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function sharePdfViaWhatsApp(opts: {
  base64: string;
  fileName: string;
  whatsappDigits: string;
  summaryText: string;
}) {
  const file = base64ToPdfFile(opts.base64, opts.fileName);

  // Use native file share on mobile/compatible browsers so the PDF document itself can be sent
  if (
    typeof navigator !== "undefined" &&
    typeof navigator.canShare === "function" &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        files: [file],
        title: opts.fileName,
        text: opts.summaryText,
      });
      return "shared";
    } catch (err: any) {
      if (err?.name === "AbortError") return "cancelled";
    }
  }

  // Fallback on desktop: download the PDF + open WhatsApp chat with full brief
  downloadPdfFile(opts.base64, opts.fileName);
  const encoded = encodeURIComponent(opts.summaryText);
  window.open(`https://wa.me/${opts.whatsappDigits}?text=${encoded}`, "_blank");
  return "fallback";
}

export function sendSummaryViaMail(opts: {
  base64: string;
  fileName: string;
  toEmail: string;
  subject: string;
  bodyText: string;
}) {
  downloadPdfFile(opts.base64, opts.fileName);
  const mailtoUrl = `mailto:${opts.toEmail}?subject=${encodeURIComponent(
    opts.subject
  )}&body=${encodeURIComponent(opts.bodyText)}`;
  window.location.href = mailtoUrl;
}

