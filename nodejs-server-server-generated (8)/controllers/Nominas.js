'use strict';

var utils = require('../utils/writer.js');
var Nominas = require('../service/NominasService');

module.exports.consultarNominaCliente = function consultarNominaCliente (req, res, next, dni) {
  Nominas.consultarNominaCliente(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
