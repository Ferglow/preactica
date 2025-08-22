// server.js
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Simulación de base de datos
let pokemons = [
  {
    id: 2,
    name: "Bulbasaur",
    type: "Grass",
    hp: 45,
    attack: 49,
    defense: 49,
  },
  {
    id: 25,
    name: "Pikachu",
    type: "Electric",
    hp: 35,
    attack: 55,
    defense: 40,
  },
];

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
