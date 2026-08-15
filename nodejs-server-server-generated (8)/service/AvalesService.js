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
  console.log("Avales operativo!");
});


/**
 * Consulta un aval por DNI
 *
 * dni String DNI del aval
 * returns Aval
 **/
exports.obtenerAvalPorDni = function(dni) {
  return new Promise(function(resolve, reject) {
    const query = 'SELECT * FROM Aval WHERE dni = ?';

    connection.query(query, [dni], function(err, results) {
      if (err) {
        reject({
          success: false,
          message: "Error al consultar el aval",
          error: err
        });
      } else if (results.length > 0) {
        resolve(results[0]); // Retorna el primer aval que coincida (DNI es único en tu lógica)
      } else {
        resolve({
          success: false,
          message: "Aval no encontrado"
        });
      }
    });
  });
};
