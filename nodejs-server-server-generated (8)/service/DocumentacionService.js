'use strict';


/**
 * Genera un informe detallado de la domiciliación
 *
 * body SolicitudInforme 
 * returns InformeDetallado
 **/
exports.generarInforme = function(body) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "contenido" : "",
  "idInforme" : "INF987654321",
  "formato" : "pdf",
  "fechaGeneracion" : "2025-03-25T14:40:00.000Z",
  "idSolicitud" : "DOM1234567890"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

