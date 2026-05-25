const mongoose = require("mongoose");

const CarroSchema = new mongoose.Schema({

    marca: String,

    modelo: String,

    ano: Number,

    quantidade: Number

});

module.exports = mongoose.model("Carro", CarroSchema);