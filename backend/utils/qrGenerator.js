const QRCode = require('qrcode');

const generateQR = async (payload) => {
  try {
    const qrData = await QRCode.toDataURL(JSON.stringify(payload));
    return qrData;
  } catch (err) {
    console.error('QR Generation Error:', err);
    throw new Error('Failed to generate QR code');
  }
};

module.exports = generateQR;
