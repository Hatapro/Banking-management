'use strict';

var utils = require('../utils/writer.js');
var Monedas = require('../service/MonedasService');

module.exports.verificarTipoMoneda = function verificarTipoMoneda (req, res, next) {
  Monedas.verificarTipoMoneda()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
