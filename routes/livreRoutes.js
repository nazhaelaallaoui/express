const express = require("express");

const router = express.Router();

const controller =
require("../controllers/livreController");

router.post("/", controller.ajouter);

router.get("/", controller.lister);

router.get("/:code", controller.details);

router.delete("/:code", controller.supprimer);

module.exports = router;