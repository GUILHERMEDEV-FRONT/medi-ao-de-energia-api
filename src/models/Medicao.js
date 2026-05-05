const mongoose = require('mongoose');

const medicaoSchema = new mongoose.Schema({
  mesAno: { type: String, required: true },
  leituraAnterior: { type: Number, required: true },
  leituraAtual: { type: Number, required: true },
  consumoKwh: { type: Number, required: true },
  valorTotal: { type: Number, required: true },
  dataCadastro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Medicao', medicaoSchema);