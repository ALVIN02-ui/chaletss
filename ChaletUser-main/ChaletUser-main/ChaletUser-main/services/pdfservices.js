const PDFDocument = require('pdfkit');

function generateVoucherPDF(booking, resStream) {
  const doc = new PDFDocument();
  doc.fontSize(20).text('Booking Voucher', { align: 'center' });
  doc.moveDown();
  doc.text(`Booking ID: ${booking._id}`);
  doc.text(`Guest: ${booking.guestName}`);
  doc.text(`Property: ${booking.propertyName}`);
  doc.text(`Check-in: ${booking.checkIn}`);
  doc.text(`Check-out: ${booking.checkOut}`);
  doc.text(`Total: ${booking.total}`);
  doc.end();
  doc.pipe(resStream);
}

module.exports = { generateVoucherPDF };
