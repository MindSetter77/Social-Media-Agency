const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/send-email', async (req, res) => {
  const { name, email, message } = req.body;

  console.log(`${name}, ${email}, ${message}, `)

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail', // lub inny provider SMTP
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    let receiver = 'olekstasiak25@gmail.com'

    for(let i =0; i<2; i++){
        await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: receiver,
        subject: `SOCIAL RUNNERS Wiadomość od ${name}`,
        text: `Email: ${email}\n\nWiadomość:\n${message}`,
    });

    receiver = 'stasiak1515@gmail.com'
    }

    

    res.status(200).json({ success: true, message: 'Wiadomość wysłana!' });
  } catch (error) {
    console.error('Błąd przy wysyłaniu:', error);
    res.status(500).json({ success: false, message: 'Nie udało się wysłać wiadomości.' });
  }
});

app.listen(PORT, () => {
  console.log(`Serwer działa na http://localhost:${PORT}`);
});