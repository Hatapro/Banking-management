'use strict';

var utils = require('../utils/writer.js');
var ControlLimites = require('../service/ControlLimitesService');

module.exports.consultarLimitesDeposito = function consultarLimitesDeposito (req, res, next, tipoCliente) {
  ControlLimites.consultarLimitesDeposito(tipoCliente)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.validarTipoMoneda = function validarTipoMoneda (req, res, next, codigoMoneda) {
  ControlLimites.validarTipoMoneda(codigoMoneda)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
