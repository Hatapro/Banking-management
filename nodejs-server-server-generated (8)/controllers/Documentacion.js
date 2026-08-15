'use strict';

var utils = require('../utils/writer.js');
var Documentacion = require('../service/DocumentacionService');

module.exports.generarInforme = function generarInforme (req, res, next, body) {
  Documentacion.generarInforme(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
