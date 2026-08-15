'use strict';

var utils = require('../utils/writer.js');
var Notificaciones = require('../service/NotificacionesService');

module.exports.enviarNotificacion = function enviarNotificacion (req, res, next, body) {
  Notificaciones.enviarNotificacion(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.notificarConcesionPrestamo = function notificarConcesionPrestamo (req, res, next, body) {
  Notificaciones.notificarConcesionPrestamo(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.notificarDenegacionPrestamo = function notificarDenegacionPrestamo (req, res, next, body) {
  Notificaciones.notificarDenegacionPrestamo(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.notificarErrorTransaccion = function notificarErrorTransaccion (req, res, next, body) {
  Notificaciones.notificarErrorTransaccion(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.notificarExitoTransaccion = function notificarExitoTransaccion (req, res, next, body) {
  Notificaciones.notificarExitoTransaccion(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
