import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  const { fullName, email, phone, service, message } = await req.json()

  if (!fullName || !email || !phone || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const serviceLabels: Record<string, string> = {
    sales: 'Real Estate Sales',
    development: 'Property Development',
    construction: 'Construction Services',
    advisory: 'Investment Advisory',
    management: 'Property Management',
    consultancy: 'Business Consultancy',
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  const mailOptions = {
    from: `"Utedeco Properties Website" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    replyTo: email,
    subject: `✉️ New Contact Enquiry: ${serviceLabels[service] || 'General'} — ${fullName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="background: linear-gradient(135deg, #0B6E4F, #09513B); padding: 32px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px;">New Contact Enquiry</h1>
          <p style="color: rgba(255,255,255,0.75); margin: 8px 0 0;">Utedeco Properties Contact Form</p>
        </div>
        <div style="background: #f9fafb; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #0B6E4F; width: 35%;">Full Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">${fullName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #0B6E4F;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${email}" style="color: #0B6E4F;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #0B6E4F;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #0B6E4F;">Service Interest</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">${serviceLabels[service] || service || 'Not specified'}</td>
            </tr>
          </table>
          <div style="margin-top: 24px;">
            <p style="font-weight: bold; color: #0B6E4F; margin-bottom: 8px;">Message:</p>
            <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb; white-space: pre-wrap; color: #374151;">${message}</div>
          </div>
          <p style="margin-top: 24px; font-size: 12px; color: #9ca3af; text-align: center;">
            Submitted via Utedeco Properties website · ${new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })} WAT
          </p>
        </div>
      </div>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Email send error (contact):', err)
    return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 })
  }
}
