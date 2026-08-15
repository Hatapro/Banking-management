'use strict';


/**
 * Actualiza la tarifa de una transferencia
 *
 * body TarifaActualizarBody 
 * no response value expected for this operation
 **/
exports.actualizarTarifa = function(body) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Consulta las tarifas por cambio de moneda
 *
 * returns Tarifa
 **/
exports.consultarTarifasCambioMoneda = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "valor" : 0.75
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Consulta las tarifas aplicables a las transferencias
 *
 * returns Tarifa
 **/
exports.consultarTarifasTransferencia = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "valor" : 0.75
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

