'use strict';

var utils = require('../utils/writer.js');
var Informe = require('../service/InformeService');

module.exports.generarInformeConcesionPrestamo = function generarInformeConcesionPrestamo (req, res, next, body) {
  Informe.generarInformeConcesionPrestamo(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.generarInformeDenegacionPrestamo = function generarInformeDenegacionPrestamo (req, res, next, body) {
  Informe.generarInformeDenegacionPrestamo(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.informeTransaccion = function informeTransaccion (req, res, next, body) {
  Informe.informeTransaccion(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
