// Arquivo principal do backend

const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();
app.use(cors());         // Permite que apps externos acessem o backend
app.use(express.json()); // Permite leitura de JSON no body

app.use("/api", routes); // Prefixo das rotas

app.listen(3000, () => {
  console.log("Servidor backend rodando em http://localhost:3000");
});
