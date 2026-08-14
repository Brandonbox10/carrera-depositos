const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Servidor de carrera de depósitos funcionando");
});

app.get("/postback", (req, res) => {
  console.log("GET recibido:", req.query);

  res.json({
    ok: true,
    method: "GET",
    data: req.query
  });
});

app.post("/postback", (req, res) => {
  console.log("POST recibido:", req.body);

  res.json({
    ok: true,
    method: "POST",
    data: req.body
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
