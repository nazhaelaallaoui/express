const express = require("express");

const router = express.Router();

const controller =
require("../controllers/empruntController");

router.get(
  "/livre/:code/emprunts",
  controller.empruntsLivre
);

router.put(
  "/abonne/:cin/emprunts",
  controller.empruntsAbonne
);

module.exports = router;