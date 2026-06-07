const express = require("express");

const router = express.Router();

const controller =
require("../controllers/abonneController");

router.post("/", controller.ajouter);

router.get("/", controller.lister);

router.get("/:cin", controller.details);

router.delete("/:cin", controller.supprimer);

module.exports = router;