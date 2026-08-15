'use strict';

var utils = require('../utils/writer.js');
var Prestamos = require('../service/PrestamosService');

module.exports.asociarAvalesAPrestamo = function asociarAvalesAPrestamo (req, res, next, body, id) {
  Prestamos.asociarAvalesAPrestamo(body, id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.consultarPrestamosCliente = function consultarPrestamosCliente (req, res, next, dni) {
  Prestamos.consultarPrestamosCliente(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.guardarPrestamoCliente = function guardarPrestamoCliente (req, res, next, body) {
  Prestamos.guardarPrestamoCliente(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
