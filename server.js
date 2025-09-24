const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Email transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // you can use Outlook, Yahoo etc.
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Route for sending email
app.get("/sendemail", async (req, res) => {
  try {
    const info = await transporter.sendMail({
      from: `"NEM Student" <${process.env.EMAIL_USER}>`,
      to: [`${process.env.EMAIL_USER}`, "venugopal.burli@masaischool.com"],
      subject: "Test Mail from NEM Student",
      text: "This is a testing Mail sent by NEM student, no need to reply.",
    });

    res.send(`✅ Email sent successfully! Message ID: ${info.messageId}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("❌ Error sending email");
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
