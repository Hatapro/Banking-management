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
  console.log("Nomina operativo!");
});


/**
 * Consulta la nómina de un cliente
 *
 * dni String DNI del cliente para consultar su nómina
 * returns List
 **/
exports.consultarNominaCliente = function(dni) {
  return new Promise(function(resolve, reject) {
    const query = 'SELECT * FROM Nomina WHERE dni = ? ORDER BY fecha DESC';

    connection.query(query, [dni], function(err, results) {
      if (err) {
        reject({
          success: false,
          message: "Error al consultar las nóminas",
          error: err
        });
      } else if (results.length > 0) {
        resolve(results); // Devuelve lista de nóminas
      } else {
        resolve({
          success: false,
          message: "No se encontraron nóminas para este cliente"
        });
      }
    });
  });
};


