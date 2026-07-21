import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  const {
    fullName, dateOfBirth, gender, phone, whatsapp, email,
    address, city, state, country, occupation, company,
    experience, interests, bankName, accountName, accountNumber,
    heardAbout, socialMedia, website,
  } = await req.json()

  if (!fullName || !email || !phone || !city || !state || !country || !occupation) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const experienceLabels: Record<string, string> = {
    '0-2': '0–2 years',
    '2-5': '2–5 years',
    '5-10': '5–10 years',
    '10+': '10+ years',
  }

  const heardAboutLabels: Record<string, string> = {
    'social-media': 'Social Media',
    website: 'Website',
    referral: 'Referral',
    news: 'News / Media',
    other: 'Other',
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
    subject: `🤝 New Affiliate Application — ${fullName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 650px; margin: 0 auto; color: #333;">
        <div style="background: linear-gradient(135deg, #0B6E4F, #D4AF37); padding: 32px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px;">New Affiliate Application</h1>
          <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0;">Utedeco Properties Affiliate Program</p>
        </div>
        <div style="background: #f9fafb; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">

          <h3 style="color: #0B6E4F; border-bottom: 2px solid #D4AF37; padding-bottom: 6px;">Personal Information</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F; width: 35%;">Full Name</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${fullName}</td>
            </tr>
            ${dateOfBirth ? `<tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Date of Birth</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${dateOfBirth}</td>
            </tr>` : ''}
            ${gender ? `<tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Gender</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${gender}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Email</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;"><a href="mailto:${email}" style="color: #0B6E4F;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Phone</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${phone}</td>
            </tr>
            ${whatsapp ? `<tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">WhatsApp</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${whatsapp}</td>
            </tr>` : ''}
            ${address ? `<tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Address</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${address}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">City / State / Country</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${city}, ${state}, ${country}</td>
            </tr>
          </table>

          <h3 style="color: #0B6E4F; border-bottom: 2px solid #D4AF37; padding-bottom: 6px;">Professional Information</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F; width: 35%;">Occupation</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${occupation}</td>
            </tr>
            ${company ? `<tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Company</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${company}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Experience</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${experienceLabels[experience] || experience}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Areas of Interest</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${Array.isArray(interests) ? interests.join(', ') : interests}</td>
            </tr>
          </table>

          <h3 style="color: #0B6E4F; border-bottom: 2px solid #D4AF37; padding-bottom: 6px;">Banking Details</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F; width: 35%;">Bank Name</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${bankName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Account Name</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${accountName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Account Number</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${accountNumber}</td>
            </tr>
          </table>

          <h3 style="color: #0B6E4F; border-bottom: 2px solid #D4AF37; padding-bottom: 6px;">Referral & Marketing</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F; width: 35%;">Heard About Us</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${heardAboutLabels[heardAbout] || heardAbout}</td>
            </tr>
            ${socialMedia ? `<tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Social Media</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${socialMedia}</td>
            </tr>` : ''}
            ${website ? `<tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0B6E4F;">Website</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;"><a href="${website}" style="color: #0B6E4F;">${website}</a></td>
            </tr>` : ''}
          </table>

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
    console.error('Email send error (affiliate):', err)
    return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 })
  }
}
