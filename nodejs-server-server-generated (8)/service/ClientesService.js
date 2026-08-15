'use strict';

const mysql = require('mysql2');
const config = {
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'Banco',
    port: 3307
};


const connection = mysql.createConnection(config);

connection.connect(function (err) {
  if (err) {
      console.error("Error al conectar con la base de datos:", err.message);
      return;
  }
  console.log("Clientes operativo!");
});



/**
 * Consulta la información de un cliente
 *
 * dni String 
 * returns Cliente
 **/
exports.consultarCliente = function (dni) {
  return new Promise(function (resolve, reject) {
    const query = 'SELECT * FROM Cliente WHERE dni = ?';

    connection.query(query, [dni], function (err, results) {
      if (err) {
        reject({
          success: false,
          message: "Error al consultar el cliente",
          error: err
        });
      } else if (results.length > 0) {
        // Devuelve el cliente encontrado (el primero, ya que DNI es único)
        resolve(results[0]);
      } else {
        resolve({
          success: false,
          message: "Cliente no encontrado"
        });
      }
    });
  });
};


/**
 * Envia los datos del cliente
 *
 * body Cliente 
 * no response value expected for this operation
 **/
exports.enviaDatosCliente = function(body) {
  return new Promise(function(resolve, reject) {
    const {
      dni,
      nombre,
      apellidos,
      direccion,
      telefono,
      estado_empleo,
      email
    } = body;

    const query = `
      INSERT INTO Cliente (
        dni,
        nombre,
        apellidos,
        direccion,
        telefono,
        estado_empleo,
        email
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      dni,
      nombre,
      apellidos,
      direccion,
      telefono || null,
      estado_empleo || null,
      email || null
    ];

    connection.query(query, values, function(err, result) {
      if (err) {
        reject({
          success: false,
          message: "Error al insertar el cliente",
          error: err
        });
      } else {
        resolve({
          success: true,
          message: "Cliente insertado correctamente",
          insertId: result.insertId
        });
      }
    });
  });
}


/**
 * Extrae los datos del cliente para la domiciliación
 *
 * dni String DNI del cliente para obtener sus datos
 * returns Cliente
 **/
exports.obtenerDatosCliente = function(dni) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "apellidos" : "Jover Espi",
  "direccion" : "Calle Alicante",
  "telefono" : "666123456",
  "nombre" : "Maria",
  "dni" : "22745870V",
  "email" : "maria@email.com"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Verifica que los campos obligatorios del cliente estén completos
 *
 * body Cliente 
 * returns ResultadoValidacion
 **/
exports.validarCamposCliente = function(body) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "valido" : true,
  "errores" : [ "El campo dirección es obligatorio" ]
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Contrasta los datos del cliente con la base de datos interna
 *
 * dni String DNI del cliente a verificar
 * returns ResultadoVerificacion
 **/
exports.verificarDatosCliente = function(dni) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "verificado" : true,
  "discrepancias" : [ "El teléfono no coincide con el registrado" ]
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

