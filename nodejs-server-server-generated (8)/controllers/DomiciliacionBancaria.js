'use strict';

var utils = require('../utils/writer.js');
var DomiciliacionBancaria = require('../service/DomiciliacionBancariaService');

module.exports.finalizarDomiciliacion = function finalizarDomiciliacion (req, res, next, body) {
  DomiciliacionBancaria.finalizarDomiciliacion(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.iniciarDomiciliacion = function iniciarDomiciliacion (req, res, next, body) {
  DomiciliacionBancaria.iniciarDomiciliacion(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
