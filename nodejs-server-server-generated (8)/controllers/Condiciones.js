'use strict';

var utils = require('../utils/writer.js');
var Condiciones = require('../service/CondicionesService');

module.exports.consultarCondicionesPrestamo = function consultarCondicionesPrestamo (req, res, next) {
  Condiciones.consultarCondicionesPrestamo()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
