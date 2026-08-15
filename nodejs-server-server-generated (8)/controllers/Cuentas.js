'use strict';

var utils = require('../utils/writer.js');
var Cuentas = require('../service/CuentasService');

module.exports.actualizarSaldoCuenta = function actualizarSaldoCuenta (req, res, next, body, dni) {
  Cuentas.actualizarSaldoCuenta(body, dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.comprobarDatosCuentas = function comprobarDatosCuentas (req, res, next, dni) {
  Cuentas.comprobarDatosCuentas(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.consultaSaldoCuenta = function consultaSaldoCuenta (req, res, next, dni) {
  Cuentas.consultaSaldoCuenta(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.consultarCuentaActiva = function consultarCuentaActiva (req, res, next, iban, dni) {
  Cuentas.consultarCuentaActiva(dni, iban)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.consultarHistorialCuenta = function consultarHistorialCuenta (req, res, next, iban, dni) {
  Cuentas.consultarHistorialCuenta(dni, iban)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
