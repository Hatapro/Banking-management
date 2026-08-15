'use strict';

var utils = require('../utils/writer.js');
var Transaccion = require('../service/TransaccionService');

module.exports.enviarImporteTransaccion = function enviarImporteTransaccion (req, res, next, body) {
  Transaccion.enviarImporteTransaccion(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.transaccionConsultar = function transaccionConsultar (req, res, next, iban) {
  Transaccion.transaccionConsultar(iban)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
