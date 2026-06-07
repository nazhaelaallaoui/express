const express = require("express");

const router = express.Router();

const controller =
require("../controllers/empruntController");

router.get("/", controller.lister);

router.get("/:numero", controller.details);

router.post("/", controller.ajouter);

router.put("/:numero", controller.modifier);

router.delete("/:numero", controller.supprimer);

module.exports = router;