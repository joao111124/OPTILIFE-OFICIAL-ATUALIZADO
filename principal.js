// Exemplo: mudar automaticamente de slide a cada 4 segundos
const meuCarrossel = document.querySelector('#meuCarrossel');
const carrossel = new bootstrap.Carousel(meuCarrossel, {
    interval: 5000,
    ride: 'carousel'
});

// parte para newsletter

import express from "express";
import nodemailer from "nodemailer";

const app = express();
app.use(express.json());

app.post("/newsletter", async (req, res) => {
  const { email } = req.body;

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "seuemail@gmail.com",
      pass: "suasenha" // ou app password
    }
  });

  await transporter.sendMail({
    from: '"OptiLife Newsletter" <seuemail@gmail.com>',
    to: email,
    subject: "Obrigado por se inscrever!",
    text: "Você agora está na nossa newsletter 🚀",
  });

  res.json({ ok: true });
});

app.listen(3000, () => console.log("Servidor rodando..."));
