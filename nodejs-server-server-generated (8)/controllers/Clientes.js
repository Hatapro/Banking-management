'use strict';

var utils = require('../utils/writer.js');
var Clientes = require('../service/ClientesService');

module.exports.consultarCliente = function consultarCliente (req, res, next, dni) {
  Clientes.consultarCliente(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.enviaDatosCliente = function enviaDatosCliente (req, res, next, body) {
  Clientes.enviaDatosCliente(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.obtenerDatosCliente = function obtenerDatosCliente (req, res, next, dni) {
  Clientes.obtenerDatosCliente(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.validarCamposCliente = function validarCamposCliente (req, res, next, body) {
  Clientes.validarCamposCliente(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.verificarDatosCliente = function verificarDatosCliente (req, res, next, dni) {
  Clientes.verificarDatosCliente(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
