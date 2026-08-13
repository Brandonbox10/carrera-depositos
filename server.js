const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Servidor de carrera de depósitos funcionando");
});

app.post("/postback", (req, res) => {
  console.log("Postback recibido:", req.body);
  res.json({
    ok: true,
    message: "Postback recibido"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
