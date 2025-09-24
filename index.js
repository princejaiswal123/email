require('dotenv').config()
   const express = require('express')
     const nodemailer = require('nodemailer')

   const app = express()
        const PORT = process.env.PORT || 3000

       const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
              user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
})
         app.get('/sendemail', async (req, res) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: [`your_email@gmail.com`, 'venugopal.burli@masaischool.com'],
                   subject: 'Test Email from NEM Student',
            text: 'This is a testing Mail sent by NEM student, no need to reply.',
        };

            await transporter.sendMail(mailOptions)
        res.send('Email sent successfully!')
    }         catch (error) {
        console.error('Error sending email:', error)
               res.status(500).send('Failed to send email')
    }
})
            app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
