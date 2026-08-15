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
  console.log("Prestamos operativo!");
});


/**
 * Asocia uno o más avales a un préstamo
 *
 * body List 
 * id String ID del préstamo
 * no response value expected for this operation
 **/
exports.asociarAvalesAPrestamo = function(body, idPrestamo) {
  return new Promise(function(resolve, reject) {
    if (!Array.isArray(body)) {
      return reject({
        success: false,
        message: "El cuerpo debe ser una lista de avales"
      });
    }

    const insertedAvales = [];

    // Usamos una conexión con transacciones
    connection.beginTransaction(err => {
      if (err) return reject({ success: false, message: "Error al iniciar transacción", error: err });

      const processAval = (index) => {
        if (index >= body.length) {
          // Si hemos insertado todos, confirmamos la transacción
          return connection.commit(commitErr => {
            if (commitErr) {
              return connection.rollback(() => {
                reject({ success: false, message: "Error al confirmar transacción", error: commitErr });
              });
            }
            resolve({ success: true, message: "Avales asociados correctamente", avales: insertedAvales });
          });
        }

        const aval = body[index];
        const {
          nombre,
          dni,
          telefono,
          direccion,
          email,
          tipo_garantia
        } = aval;

        // Paso 1: Insertar aval
        const insertAvalQuery = `
          INSERT INTO Aval (nombre, dni, telefono, direccion, email)
          VALUES (?, ?, ?, ?, ?)
        `;

        const avalValues = [nombre, dni, telefono || null, direccion || null, email || null];

        connection.query(insertAvalQuery, avalValues, function(err, result) {
          if (err) {
            return connection.rollback(() => {
              reject({ success: false, message: "Error al insertar aval", error: err });
            });
          }

          const idAval = result.insertId;
          insertedAvales.push({ idAval, nombre });

          // Paso 2: Asociar con el préstamo
          const insertRelacionQuery = `
            INSERT INTO Prestamo_Aval (idPrestamo, idAval, tipo_garantia)
            VALUES (?, ?, ?)
          `;
          const relacionValues = [idPrestamo, idAval, tipo_garantia || null];

          connection.query(insertRelacionQuery, relacionValues, function(err2) {
            if (err2) {
              return connection.rollback(() => {
                reject({ success: false, message: "Error al asociar aval con préstamo", error: err2 });
              });
            }

            // Continuamos con el siguiente aval
            processAval(index + 1);
          });
        });
      };

      // Iniciar proceso
      processAval(0);
    });
  });
};


/**
 * Consulta los préstamos de un cliente
 *
 * dni String DNI del cliente para el que se consultan los préstamos
 * returns List
 **/
exports.consultarPrestamosCliente = function(dni) {
  return new Promise(function(resolve, reject) {
    const query = 'SELECT * FROM Prestamo WHERE dni = ?';

    connection.query(query, [dni], function(err, results) {
      if (err) {
        reject({
          success: false,
          message: "Error al consultar los préstamos",
          error: err
        });
      } else if (results.length > 0) {
        resolve(results); // devuelve todos los préstamos del cliente
      } else {
        resolve({
          success: false,
          message: "No se encontraron préstamos para el cliente"
        });
      }
    });
  });
};



/**
 * Guarda los datos de un nuevo préstamo
 *
 * body Prestamo 
 * no response value expected for this operation
 **/
exports.guardarPrestamoCliente = function(body) {
  return new Promise(function(resolve, reject) {
    const {
      idPrestamo,
      dni,
      monto,
      tasaInteres,
      plazo,
      estado
    } = body;

    const query = `
      INSERT INTO Prestamo (
        idPrestamo,
        dni,
        monto,
        tasaInteres,
        plazo,
        estado
      ) VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
      idPrestamo,
      dni,
      monto,
      tasaInteres,
      plazo,
      estado
    ];

    connection.query(query, values, function(err, result) {
      if (err) {
        reject({
          success: false,
          message: "Error al guardar el préstamo",
          error: err
        });
      } else {
        resolve({
          success: true,
          message: "Préstamo guardado correctamente",
          insertId: result.insertId
        });
      }
    });
  });
};


