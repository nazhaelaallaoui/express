const mongoose = require("mongoose");

const empruntSchema = new mongoose.Schema({
  numEmprunt: {
    type: Number,
    required: true,
    unique: true
  },

  cin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Abonne",
    required: true
  },

  numLiv: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Livre",
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Emprunt", empruntSchema);