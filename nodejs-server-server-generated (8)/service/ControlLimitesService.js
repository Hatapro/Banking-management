'use strict';


/**
 * Consulta los límites de depósito aplicables al cliente
 *
 * tipoCliente String Tipo de cliente para determinar límites aplicables
 * returns LimitesDeposito
 **/
exports.consultarLimitesDeposito = function(tipoCliente) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "limiteMensual" : 20000,
  "tipoCliente" : "particular",
  "limiteDiario" : 5000,
  "limitePorOperacion" : 3000
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Valida si la moneda es aceptada por el sistema
 *
 * codigoMoneda String Código de la moneda a validar
 * returns ResultadoValidacionMoneda
 **/
exports.validarTipoMoneda = function(codigoMoneda) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "codigoMoneda" : "EUR",
  "aceptada" : true,
  "tasaConversion" : 1
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

