const express = require('express');
const router = express.Router();
const { generateVoucherPDF } = require('../services/pdfService');
const { sendBookingEmail } = require('../services/emailService');
const Booking = require('../models/Booking');

router.post('/book', async (req, res) => {
  const bookingData = req.body; // validate properly
  const booking = await Booking.create(bookingData);

  // generate voucher as buffer to attach to email
  const stream = require('stream');
  const bufferStream = new stream.PassThrough();
  generateVoucherPDF(booking, bufferStream);

  // collect buffer
  const chunks = [];
  bufferStream.on('data', (c) => chunks.push(c));
  bufferStream.on('end', async () => {
    const pdfBuffer = Buffer.concat(chunks);
    // send confirmation email
    await sendBookingEmail(
      booking.email,
      `Booking Confirmation ${booking._id}`,
      `Dear ${booking.guestName}, your booking is confirmed.`,
      [{ content: pdfBuffer.toString('base64'), filename: `voucher_${booking._id}.pdf`, type: 'application/pdf', disposition: 'attachment' }]
    );
    res.json({ success: true, bookingId: booking._id });
  });
});
module.exports = router;
