import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, company, email, phone, serviceId, serviceName, needDesc, budget } = body;

    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json({ error: "Le nom complet est requis." }, { status: 400 });
    }
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Une adresse e-mail valide est requise." }, { status: 400 });
    }
    if (!phone || typeof phone !== "string" || phone.trim().length < 6) {
      return NextResponse.json({ error: "Un numéro de téléphone valide est requis." }, { status: 400 });
    }
    if (!needDesc || typeof needDesc !== "string" || needDesc.trim().length < 5) {
      return NextResponse.json({ error: "La description du besoin est requise." }, { status: 400 });
    }

    const newRequest = await prisma.request.create({
      data: {
        fullName: fullName.trim(),
        company: company ? String(company).trim() : null,
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        serviceId: serviceId || null,
        serviceName: serviceName || "Demande générale",
        needDesc: needDesc.trim(),
        budget: budget ? String(budget).trim() : null,
        status: "NOUVELLE",
      },
    });

    return NextResponse.json({ success: true, id: newRequest.id }, { status: 201 });
  } catch (err: any) {
    console.error("Error creating request:", err);
    return NextResponse.json(
      { error: "Erreur serveur lors de l'enregistrement de la demande." },
      { status: 500 }
    );
  }
}
