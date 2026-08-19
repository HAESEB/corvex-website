import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

// Types for the contact form
interface ContactFormData {
  name: string
  company: string
  email: string
  phone?: string
  fleetSize: string
  industry: string
  message: string
}

// Validation function
function validateContactForm(data: ContactFormData): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data.name || data.name.trim().length < 2) {
    errors.push("Name must be at least 2 characters")
  }

  if (!data.company || data.company.trim().length < 2) {
    errors.push("Company name must be at least 2 characters")
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Valid email address is required")
  }

  if (!data.fleetSize) {
    errors.push("Fleet size is required")
  }

  if (!data.industry) {
    errors.push("Industry is required")
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.push("Message must be at least 10 characters")
  }

  return { valid: errors.length === 0, errors }
}

// Sanitize input to prevent injection
function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .slice(0, 5000) // Limit length
}

// Format email content
function formatEmailContent(data: ContactFormData): string {
  const sanitized = {
    name: sanitizeInput(data.name),
    company: sanitizeInput(data.company),
    email: sanitizeInput(data.email),
    phone: data.phone ? sanitizeInput(data.phone) : "Not provided",
    fleetSize: sanitizeInput(data.fleetSize),
    industry: sanitizeInput(data.industry),
    message: sanitizeInput(data.message),
  }

  return `
New Fleet Care Enquiry - CORVEX Fleet

--- Contact Details ---
Name: ${sanitized.name}
Company: ${sanitized.company}
Email: ${sanitized.email}
Phone: ${sanitized.phone}

--- Fleet Details ---
Fleet Size: ${sanitized.fleetSize}
Industry: ${sanitized.industry}

--- Message ---
${sanitized.message}

---
Submitted from: https://corvex-fleet.com
Timestamp: ${new Date().toISOString()}
  `.trim()
}

// Check if all required SMTP environment variables are set
function isEmailConfigured(): boolean {
  return !!(
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  )
}

// Create nodemailer transporter
function createTransporter() {
  const host = process.env.SMTP_HOST!
  const port = parseInt(process.env.SMTP_PORT!, 10)
  const secure = port === 465 // true for 465, false for other ports (STARTTLS)

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER!,
      pass: process.env.SMTP_PASS!,
    },
    // Connection timeout and retry settings
    connectionTimeout: 10000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
  })
}

export async function POST(request: NextRequest) {
  let body: ContactFormData | null = null

  // Parse JSON body with proper error handling
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { success: false, errors: ["Invalid JSON body"] },
      { status: 422 }
    )
  }

  // Validate required fields
  const { valid, errors } = validateContactForm(body as ContactFormData)

  if (!valid) {
    return NextResponse.json(
      { success: false, errors },
      { status: 400 }
    )
  }

  // At this point, body is guaranteed to be valid ContactFormData
  const formData = body as ContactFormData

  // Get environment variables
  const recipientEmail = process.env.CONTACT_EMAIL || "haesebindustries.ltd@gmail.com"
  const senderEmail = process.env.SMTP_FROM || process.env.EMAIL_FROM || "noreply@corvex-fleet.com"

  // Check if email is configured
  const emailConfigured = isEmailConfigured()

  if (!emailConfigured) {
    // Development mode - log the form data instead of sending email
    console.log("=== CONTACT FORM SUBMISSION (DEV MODE - EMAIL NOT CONFIGURED) ===")
    console.log("To:", recipientEmail)
    console.log("From:", senderEmail)
    console.log(formatEmailContent(formData))
    console.log("=== END CONTACT FORM ===")

    // Return clear dev mode response - don't pretend email was sent
    return NextResponse.json(
      {
        success: true,
        message: "Enquiry received (development mode - email not configured). Check server logs for details.",
        devMode: true,
      },
      { status: 200 }
    )
  }

  // Production: Send actual email using nodemailer
  try {
    const transporter = createTransporter()

    // Verify connection before sending
    await transporter.verify()

    const emailContent = formatEmailContent(formData)
    const subject = `New Fleet Care Enquiry from ${sanitizeInput(formData.name)} - ${sanitizeInput(formData.company)}`

    await transporter.sendMail({
      from: senderEmail,
      to: recipientEmail,
      subject,
      text: emailContent,
      html: emailContent.replace(/\n/g, "<br>"),
    })

    // Close the transporter connection
    transporter.close()

    console.log(`Contact form email sent successfully to ${recipientEmail}`)

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully. Our team will respond within 24 hours.",
      },
      { status: 200 }
    )
  } catch (error) {
    // Log detailed error server-side (without credentials)
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    const errorCode = error instanceof Error && "code" in error ? (error as { code: string }).code : undefined
    console.error("Contact form email send failed:", {
      message: errorMessage,
      code: errorCode,
      recipient: recipientEmail,
      timestamp: new Date().toISOString(),
    })

    // Return appropriate error response
    // Don't expose internal error details to the client
    return NextResponse.json(
      {
        success: false,
        errors: ["Failed to send enquiry. Please try again later or contact us directly."],
      },
      { status: 500 }
    )
  }
}