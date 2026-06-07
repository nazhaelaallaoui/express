const mongoose = require("mongoose");

const livreSchema = new mongoose.Schema({
  numLivre: {
    type: String,
    required: true,
    unique: true
  },

  typeLivre: {
    type: String,
    required: true
  },

  titre: {
    type: String,
    required: true
  },

  nbrExemplaire: {
    type: Number,
    default: 1
  }
});

module.exports = mongoose.model("Livre", livreSchema);