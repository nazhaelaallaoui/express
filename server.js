require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/abonne",
require("./routes/abonneRoutes"));

app.use("/livre",
require("./routes/livreRoutes"));

app.use("/emprunt",
require("./routes/empruntRoutes"));

app.use("/",
require("./routes/sousRessourcesRoutes"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Serveur démarré sur le port ${PORT}`
  );
});