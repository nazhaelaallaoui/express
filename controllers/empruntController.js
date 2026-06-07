const Emprunt = require("../models/Emprunt");

exports.ajouter = async (req, res) => {
  try {
    const emprunt = await Emprunt.create(req.body);

    res.status(201).json(emprunt);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.lister = async (req, res) => {
  try {
    const emprunts = await Emprunt.find()
      .populate("cin")
      .populate("numLiv")
      .sort({ date: -1 });

    res.json(emprunts);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.details = async (req, res) => {
  try {
    const emprunt = await Emprunt.findOne({
      numEmprunt: req.params.numero
    })
      .populate("cin")
      .populate("numLiv");

    res.json(emprunt);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.modifier = async (req, res) => {
  try {
    const emprunt = await Emprunt.findOneAndUpdate(
      {
        numEmprunt: req.params.numero
      },
      req.body,
      { new: true }
    );

    res.json(emprunt);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.supprimer = async (req, res) => {
  try {
    await Emprunt.findOneAndDelete({
      numEmprunt: req.params.numero
    });

    res.json({
      message: "Emprunt supprimé"
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.empruntsLivre = async (req, res) => {
  try {
    const emprunts = await Emprunt.find()
      .populate("cin")
      .populate("numLiv");

    const resultat = emprunts.filter(
      e => e.numLiv.numLivre === req.params.code
    );

    res.json(resultat);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.empruntsAbonne = async (req, res) => {
  try {
    const emprunts = await Emprunt.find()
      .populate("cin")
      .populate("numLiv");

    const resultat = emprunts.filter(
      e => e.cin.cin === req.params.cin
    );

    res.json(resultat);
  } catch (error) {
    res.status(500).json(error);
  }
};