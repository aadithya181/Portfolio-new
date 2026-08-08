import express from 'express';

const router = express.Router();

// POST /api/contact - Submit contact message
router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  // Simple validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, and message.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  // Log message received on server console
  console.log('----------------------------------------------------');
  console.log('📩 NEW CONTACT MESSAGE RECEIVED');
  console.log(`From: ${name} (${email})`);
  console.log(`Message: ${message}`);
  console.log('----------------------------------------------------');

  return res.status(200).json({
    success: true,
    message: 'Thank you for reaching out! Your message has been received.',
    data: {
      name,
      email,
      timestamp: new Date().toISOString()
    }
  });
});

export default router;
