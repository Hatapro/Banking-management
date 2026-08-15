'use strict';

var utils = require('../utils/writer.js');
var Tarifas = require('../service/TarifasService');

module.exports.actualizarTarifa = function actualizarTarifa (req, res, next, body) {
  Tarifas.actualizarTarifa(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.consultarTarifasCambioMoneda = function consultarTarifasCambioMoneda (req, res, next) {
  Tarifas.consultarTarifasCambioMoneda()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.consultarTarifasTransferencia = function consultarTarifasTransferencia (req, res, next) {
  Tarifas.consultarTarifasTransferencia()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
