'use strict';

var utils = require('../utils/writer.js');
var Fondos = require('../service/FondosService');

module.exports.validarOrigenFondos = function validarOrigenFondos (req, res, next, numeroCuenta) {
  Fondos.validarOrigenFondos(numeroCuenta)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
