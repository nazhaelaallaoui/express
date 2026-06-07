const mongoose = require("mongoose");

const abonneSchema = new mongoose.Schema({
  cin: {
    type: String,
    required: true,
    unique: true
  },

  nom: {
    type: String,
    required: true
  },

  prenom: {
    type: String,
    required: true
  },

  classe: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Abonne", abonneSchema);