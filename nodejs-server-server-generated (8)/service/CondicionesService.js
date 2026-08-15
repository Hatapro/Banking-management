'use strict';


/**
 * Consulta las condiciones de los préstamos disponibles
 *
 * returns List
 **/
exports.consultarCondicionesPrestamo = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "idCondicion" : "COND12345",
  "descripcion" : "Términos y condiciones del préstamo"
}, {
  "idCondicion" : "COND12345",
  "descripcion" : "Términos y condiciones del préstamo"
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

