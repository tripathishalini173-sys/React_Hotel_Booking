import nodemailer from "nodemailer";
export const sendMail =async(req,res)=>{
    const { name, email, message } = req.body;
    console.log(name,email,message);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    // Create a transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", // Replace if using other SMTP
      port: 587,
      secure: false,
      auth: {
        user: "abhishekjee@gmail.com",      // replace with your email
        pass: "omuf vjom iwbe cunq",         // replace with app password
      },
    });

    // Mail options
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: "abhishekjee@gmail.com",          // destination email
      subject: `New Contact Message from ${name}`,
      text: message,
      html: `<p>${message}</p><p>From: ${name} (${email})</p>`,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email." });
  }
}