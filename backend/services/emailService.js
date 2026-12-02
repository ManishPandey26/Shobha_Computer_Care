import nodemailer from "nodemailer";

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Generate HTML email template
function generateBookingEmail(booking, service, status, customMessage = "") {
  const statusMessages = {
    pending: {
      subject: "Booking Request Received - Pending Confirmation",
      title: "We've Received Your Booking Request!",
      message:
        "Your service booking request has been received and is currently pending confirmation. Our team will review your request and get back to you shortly.",
      color: "#f59e0b",
    },
    confirmed: {
      subject: "Booking Confirmed! 🎉",
      title: "Your Booking Has Been Confirmed!",
      message:
        "Great news! Your service booking has been confirmed. Our technician will arrive at your scheduled time.",
      color: "#10b981",
    },
    completed: {
      subject: "Service Completed ✅",
      title: "Your Service Has Been Completed!",
      message:
        "We're happy to inform you that your service has been successfully completed. Thank you for choosing us!",
      color: "#3b82f6",
    },
    cancelled: {
      subject: "Booking Cancelled ❌",
      title: "Booking Cancelled",
      message:
        "Your booking has been cancelled. If you have any questions, please contact our support team.",
      color: "#ef4444",
    },
  };

  const statusInfo = statusMessages[status] || statusMessages.pending;
  const statusColors = {
    pending: "#f59e0b",
    confirmed: "#10b981",
    completed: "#3b82f6",
    cancelled: "#ef4444",
  };

  const statusLabels = {
    pending: "⏳ Pending",
    confirmed: "✅ Confirmed",
    completed: "✅ Completed",
    cancelled: "❌ Cancelled",
  };

  const dateStr = new Date(booking.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; background-color: #f3f4f6; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff; }
        .header { background: linear-gradient(135deg, #059669, #047857); padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
        .header h1 { color: white; margin: 0; font-size: 24px; }
        .header p { color: #d1fae5; margin: 5px 0 0; }
        .content { padding: 30px; background: white; }
        .status-badge { display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; color: white; background: ${statusColors[status] || "#6b7280"}; margin: 10px 0; }
        .booking-details { background: #f9fafb; padding: 20px; border-radius: 8px; margin: 15px 0; }
        .booking-details table { width: 100%; border-collapse: collapse; }
        .booking-details td { padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
        .booking-details td:first-child { font-weight: bold; color: #4b5563; width: 120px; }
        .booking-details td:last-child { color: #1f2937; }
        .custom-message { background: #fef3c7; padding: 15px; border-radius: 8px; border-left: 4px solid #f59e0b; margin: 15px 0; }
        .custom-message p { margin: 0; color: #92400e; }
        .footer { text-align: center; padding: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
        .footer a { color: #059669; text-decoration: none; }
        .button { display: inline-block; padding: 10px 24px; background: #059669; color: white; text-decoration: none; border-radius: 6px; margin-top: 10px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔧 Shobha Computer Care</h1>
          <p>IT Products & Services</p>
        </div>
        <div class="content">
          <h2>${statusInfo.title}</h2>
          <div class="status-badge">${statusLabels[status]}</div>
          <p style="color: #4b5563; line-height: 1.6;">${statusInfo.message}</p>
          ${customMessage ? `<div class="custom-message"><p><strong>📝 Note from Admin:</strong> ${customMessage}</p></div>` : ""}
          
          <div class="booking-details">
            <h3 style="margin-top: 0; color: #1f2937;">📋 Booking Details</h3>
            <table>
              <tr><td>Service</td><td><strong>${service?.name || "Unknown Service"}</strong></td></tr>
              <tr><td>Category</td><td>${service?.category || "N/A"}</td></tr>
              <tr><td>Date</td><td>${dateStr}</td></tr>
              <tr><td>Time</td><td>${booking.time}</td></tr>
              <tr><td>Customer</td><td>${booking.customerName}</td></tr>
              <tr><td>Phone</td><td>${booking.customerPhone || "N/A"}</td></tr>
              <tr><td>Address</td><td>${booking.customerAddress || "N/A"}</td></tr>
              <tr><td>Booking ID</td><td><strong>#${booking.bookingNumber}</strong></td></tr>
            </table>
          </div>

          <div style="text-align: center; margin-top: 20px;">
            <a href="${process.env.FRONTEND_URL || "http://localhost:5173"}/my-bookings" class="button">View My Bookings</a>
          </div>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} Shobha Computer Care. All rights reserved.</p>
          <p>Need help? <a href="mailto:${process.env.EMAIL_FROM}">Contact Support</a></p>
        </div>
      </div>
    </body>
    </html>
  `;
}

// Send email function
export async function sendBookingEmail(
  booking,
  service,
  status,
  customMessage = "",
) {
  try {
    const html = generateBookingEmail(booking, service, status, customMessage);

    const statusSubjects = {
      pending: "Booking Request Received - Pending Confirmation",
      confirmed: "Booking Confirmed! 🎉",
      completed: "Service Completed ✅",
      cancelled: "Booking Cancelled ❌",
    };

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: booking.customerEmail,
      subject: statusSubjects[status] || `Booking Status: ${status}`,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${booking.customerEmail}: ${status}`);
    return info;
  } catch (error) {
    console.error("❌ Email sending failed:", error);
    // Don't throw error - just log it
    return null;
  }
}

// ✅ Send contact form notification to admin
export async function sendContactEmail(contactMessage) {
  try {
    const adminEmail =
      process.env.EMAIL_FROM || "admin@Shobha Computer Care.com";

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; background-color: #f3f4f6; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff; }
          .header { background: linear-gradient(135deg, #059669, #047857); padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 24px; }
          .content { padding: 30px; background: white; }
          .message-box { background: #f9fafb; padding: 20px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #059669; }
          .details table { width: 100%; border-collapse: collapse; }
          .details td { padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
          .details td:first-child { font-weight: bold; color: #4b5563; width: 120px; }
          .footer { text-align: center; padding: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
          .btn { display: inline-block; padding: 10px 24px; background: #059669; color: white; text-decoration: none; border-radius: 6px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📩 New Contact Message</h1>
            <p style="color: #d1fae5;">You have received a new message from your website</p>
          </div>
          <div class="content">
            <div class="message-box">
              <p style="color: #4b5563; line-height: 1.6;">${contactMessage.message}</p>
            </div>
            <div class="details">
              <table>
                <tr><td>Name</td><td><strong>${contactMessage.name}</strong></td></tr>
                <tr><td>Email</td><td><strong>${contactMessage.email}</strong></td></tr>
                <tr><td>Phone</td><td>${contactMessage.phone || "N/A"}</td></tr>
                <tr><td>Subject</td><td>${contactMessage.subject || "No subject"}</td></tr>
                <tr><td>Sent</td><td>${new Date(contactMessage.createdAt).toLocaleString()}</td></tr>
                <tr><td>IP</td><td>${contactMessage.ipAddress || "N/A"}</td></tr>
              </table>
            </div>
            <div style="text-align: center; margin-top: 20px;">
              <a href="${process.env.FRONTEND_URL || "http://localhost:5173"}/admin/contact" class="btn">View in Admin Panel</a>
            </div>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Shobha Computer Care. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: adminEmail,
      subject: `New Contact Message from ${contactMessage.name}`,
      html,
      replyTo: contactMessage.email,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Contact email sent to admin from ${contactMessage.email}`);
    return true;
  } catch (error) {
    console.error("❌ Contact email error:", error);
    return false;
  }
}

// ✅ Send reply to user
export async function sendContactReplyEmail(
  contactMessage,
  replyMessage,
  adminName,
) {
  try {
    // ✅ Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn("⚠️ Email not configured. Skipping email send.");
      return false;
    }

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; background-color: #f3f4f6; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff; }
          .header { background: linear-gradient(135deg, #059669, #047857); padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .header h1 { color: white; margin: 0; font-size: 24px; }
          .content { padding: 30px; background: white; }
          .reply-box { background: #f0fdf4; padding: 20px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #059669; }
          .footer { text-align: center; padding: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px; }
          .btn { display: inline-block; padding: 10px 24px; background: #059669; color: white; text-decoration: none; border-radius: 6px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📬 We've Responded to Your Inquiry</h1>
            <p style="color: #d1fae5;">Shobha Computer Care Team</p>
          </div>
          <div class="content">
            <p>Dear <strong>${contactMessage.name}</strong>,</p>
            <p>Thank you for contacting us. Here's our response to your inquiry:</p>
            <div class="reply-box">
              <p style="color: #1f2937; line-height: 1.6;">${replyMessage}</p>
            </div>
            <p style="color: #4b5563; font-size: 14px; margin-top: 10px;">
              <strong>Your Original Message:</strong><br>
              ${contactMessage.message}
            </p>
            <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
              If you have any further questions, feel free to reply to this email or contact us directly.
            </p>
            <div style="text-align: center; margin-top: 20px;">
              <a href="${process.env.FRONTEND_URL || "http://localhost:5173"}/contact" class="btn">Visit Our Website</a>
            </div>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Shobha Computer Care. All rights reserved.</p>
            <p style="font-size: 12px;">Janakinagar Chowk, Tilottama-03, Nepal | 9864400400</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: contactMessage.email,
      subject: `Re: ${contactMessage.subject || "Your inquiry"} - Shobha Computer Care`,
      html,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Reply email sent to ${contactMessage.email}`);
    return true;
  } catch (error) {
    console.error("❌ Reply email error:", error);
    // ✅ Don't throw error - just log it
    return false;
  }
}
