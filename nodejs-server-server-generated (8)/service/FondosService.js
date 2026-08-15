'use strict';


/**
 * Valida el origen de los fondos mediante registros históricos
 *
 * numeroCuenta String Número de cuenta para validar fondos
 * returns ResultadoValidacionFondos
 **/
exports.validarOrigenFondos = function(numeroCuenta) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "nivelRiesgo" : "bajo",
  "observaciones" : "Fondos verificados correctamente",
  "origenLegitimo" : true
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

