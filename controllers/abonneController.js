const Abonne = require("../models/Abonne");

exports.ajouter = async (req, res) => {
  try {
    const abonne = await Abonne.create(req.body);

    res.status(201).json(abonne);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.lister = async (req, res) => {
  try {
    const abonnes = await Abonne.find();

    res.json(abonnes);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.details = async (req, res) => {
  try {
    const abonne = await Abonne.findOne({
      cin: req.params.cin
    });

    if (!abonne)
      return res.status(404).json({
        message: "Abonné introuvable"
      });

    res.json(abonne);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.supprimer = async (req, res) => {
  try {
    await Abonne.findOneAndDelete({
      cin: req.params.cin
    });

    res.json({
      message: "Abonné supprimé"
    });
  } catch (error) {
    res.status(500).json(error);
  }
};