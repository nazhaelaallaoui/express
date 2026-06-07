const Livre = require("../models/Livre");

exports.ajouter = async (req, res) => {
  try {
    const livre = await Livre.create(req.body);

    res.status(201).json(livre);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.lister = async (req, res) => {
  try {
    const livres = await Livre.find();

    res.json(livres);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.details = async (req, res) => {
  try {
    const livre = await Livre.findOne({
      numLivre: req.params.code
    });

    res.json(livre);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.supprimer = async (req, res) => {
  try {
    await Livre.findOneAndDelete({
      numLivre: req.params.code
    });

    res.json({
      message: "Livre supprimé"
    });
  } catch (error) {
    res.status(500).json(error);
  }
};