import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const body = await req.json();
  const { name, email, phonePrefix, phone, country, poles, requestType, timeline, message } = body;

  if (!name || !email || !phone || !message) {
    return NextResponse.json({ error: 'Champs obligatoires manquants.' }, { status: 400 });
  }

  try {
    await resend.emails.send({
      from: 'EPIC Formulaire <noreply@epic-conseil.fr>',
      to: 'contact@epic-conseil.fr',
      replyTo: email,
      subject: `Nouvelle demande de contact — ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #0f1e3c;">
          <div style="background: #0f1e3c; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #C9A96E; font-size: 20px; margin: 0;">Nouvelle demande de contact</h1>
          </div>
          <div style="background: #f9fafb; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #6b7280; width: 160px;">Nom</td><td style="padding: 8px 0; font-weight: 600;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #6b7280;">Email</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #1B3A6B;">${email}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #6b7280;">Téléphone</td><td style="padding: 8px 0;">${phonePrefix} ${phone}</td></tr>
              ${country ? `<tr><td style="padding: 8px 0; color: #6b7280;">Pays</td><td style="padding: 8px 0;">${country}</td></tr>` : ''}
              ${poles?.length ? `<tr><td style="padding: 8px 0; color: #6b7280;">Pôle(s)</td><td style="padding: 8px 0;">${poles.join(', ')}</td></tr>` : ''}
              ${requestType ? `<tr><td style="padding: 8px 0; color: #6b7280;">Type de demande</td><td style="padding: 8px 0;">${requestType}</td></tr>` : ''}
              ${timeline ? `<tr><td style="padding: 8px 0; color: #6b7280;">Délai</td><td style="padding: 8px 0;">${timeline}</td></tr>` : ''}
            </table>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
            <p style="color: #6b7280; margin: 0 0 8px;">Message</p>
            <p style="margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return NextResponse.json({ error: 'Erreur lors de l\'envoi.' }, { status: 500 });
  }
}
