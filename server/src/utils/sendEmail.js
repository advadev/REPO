const nodemailer = require('nodemailer');

/**
 * Send Email
 * @param {Object} options - Email options
 * @param {string} options.email - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.message - Plain text message
 * @param {string} options.html - HTML message (optional)
 */
const sendEmail = async (options) => {
  // Create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // Email options
  const mailOptions = {
    from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html || options.message,
  };

  // Send email
  const info = await transporter.sendMail(mailOptions);

  console.log(`📧 Email sent: ${info.messageId}`);
  return info;
};

/**
 * Send Email Verification
 * @param {Object} user - User object
 * @param {string} verificationUrl - Verification URL
 */
const sendVerificationEmail = async (user, verificationUrl) => {
  const message = `
    Welcome to American Family Club!

    Please verify your email by clicking the link below:
    ${verificationUrl}

    This link will expire in 24 hours.

    If you did not create an account, please ignore this email.
  `;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1a472a 0%, #2d5a3d 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; padding: 12px 30px; background: #d4af37; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to American Family Club</h1>
        </div>
        <div class="content">
          <h2>Verify Your Email Address</h2>
          <p>Hello ${user.firstName},</p>
          <p>Thank you for joining American Family Club. Please verify your email address to activate your account.</p>
          <a href="${verificationUrl}" class="button">Verify Email</a>
          <p>Or copy and paste this link into your browser:</p>
          <p style="word-break: break-all; color: #666;">${verificationUrl}</p>
          <p><strong>This link will expire in 24 hours.</strong></p>
          <p>If you did not create an account, please ignore this email.</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} American Family Club. All rights reserved.</p>
          <p>Est. 1876 | Aleppo, Syria</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Email Verification - American Family Club',
    message,
    html,
  });
};

/**
 * Send Password Reset Email
 * @param {Object} user - User object
 * @param {string} resetUrl - Password reset URL
 */
const sendPasswordResetEmail = async (user, resetUrl) => {
  const message = `
    You are receiving this email because you (or someone else) has requested a password reset for your account.

    Please click the link below to reset your password:
    ${resetUrl}

    This link will expire in 1 hour.

    If you did not request this, please ignore this email and your password will remain unchanged.
  `;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1a472a 0%, #2d5a3d 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; padding: 12px 30px; background: #d4af37; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .warning { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Password Reset Request</h1>
        </div>
        <div class="content">
          <h2>Reset Your Password</h2>
          <p>Hello ${user.firstName},</p>
          <p>You requested to reset your password for your American Family Club account.</p>
          <a href="${resetUrl}" class="button">Reset Password</a>
          <p>Or copy and paste this link into your browser:</p>
          <p style="word-break: break-all; color: #666;">${resetUrl}</p>
          <div class="warning">
            <strong>⚠️ Security Notice:</strong> This link will expire in 1 hour for your security.
          </div>
          <p>If you did not request a password reset, please ignore this email. Your password will remain unchanged.</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} American Family Club. All rights reserved.</p>
          <p>Est. 1876 | Aleppo, Syria</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Password Reset Request - American Family Club',
    message,
    html,
  });
};

/**
 * Send Welcome Email (after verification)
 * @param {Object} user - User object
 */
const sendWelcomeEmail = async (user) => {
  const dashboardUrl = `${process.env.CLIENT_URL}/dashboard`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1a472a 0%, #2d5a3d 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; padding: 12px 30px; background: #d4af37; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .features { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
        .feature-item { margin: 10px 0; padding-left: 25px; position: relative; }
        .feature-item:before { content: "✓"; position: absolute; left: 0; color: #2d5a3d; font-weight: bold; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to American Family Club!</h1>
          <p>Your account is now active</p>
        </div>
        <div class="content">
          <h2>Hello ${user.firstName}!</h2>
          <p>We're excited to have you as a member of the American Family Club family.</p>
          ${user.membershipId ? `<p><strong>Your Membership ID:</strong> ${user.membershipId}</p>` : ''}

          <div class="features">
            <h3>What's Next?</h3>
            <div class="feature-item">Book facilities like Padel courts and Swimming pool</div>
            <div class="feature-item">Register for exclusive events and tournaments</div>
            <div class="feature-item">Explore our restaurants and digital menus</div>
            <div class="feature-item">Stay updated with club news and offers</div>
          </div>

          <a href="${dashboardUrl}" class="button">Go to Dashboard</a>

          <p>If you have any questions, feel free to contact us anytime.</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} American Family Club. All rights reserved.</p>
          <p>Est. 1876 | Aleppo, Syria</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Welcome to American Family Club!',
    message: `Welcome ${user.firstName}! Your account is now active.`,
    html,
  });
};

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
};
