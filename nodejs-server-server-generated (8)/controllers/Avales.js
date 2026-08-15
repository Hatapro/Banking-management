'use strict';

var utils = require('../utils/writer.js');
var Avales = require('../service/AvalesService');

module.exports.obtenerAvalPorDni = function obtenerAvalPorDni (req, res, next, dni) {
  Avales.obtenerAvalPorDni(dni)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
