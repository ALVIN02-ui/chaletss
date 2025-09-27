const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendBookingEmail(to, subject, text, attachments = []) {
  const msg = { to, from: process.env.EMAIL_FROM, subject, text, attachments };
  return sgMail.send(msg);
}

module.exports = { sendBookingEmail };
