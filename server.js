const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// arquivos públicos
app.use(express.static(path.join(__dirname, "public")));

// recebe respostas
app.post("/submit", (req, res) => {
  const time = new Date().toLocaleString("pt-BR");

  console.log("================================");
  console.log("[NOVA RESPOSTA]");
  console.log("Hora:", time);
  console.log("IP:", req.headers["x-forwarded-for"] || req.socket.remoteAddress);

  Object.entries(req.body).forEach(([key, value]) => {
    console.log(`${key.toUpperCase()}:`, value);
  });

  console.log("NOTA FINAL: 10/10 ⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐");
  console.log("================================");

  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log("Servidor rodando na porta", PORT);
});
