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
    console.log("Transaccion operativo!");
});


/**
 * Envia el importe
 *
 * body Transaccion 
 * no response value expected for this operation
 **/
exports.enviarImporteTransaccion = function(data) {
  return new Promise(function (resolve, reject) {
    const { iban, tipo_transaccion, cantidad, codigo_moneda, concepto, estado } = data;

    if (!iban || !tipo_transaccion || !cantidad || !codigo_moneda) {
      reject({
        success: false,
        message: 'Faltan campos requeridos: iban, tipo_transaccion, cantidad o codigo_moneda'
      });
      return;
    }

    const estadosValidos = ['pendiente', 'completada', 'rechazada'];
    const estadoFinal = estadosValidos.includes(estado) ? estado : 'pendiente';

    // Buscar cuenta por IBAN
    const queryCuenta = 'SELECT id FROM Cuenta WHERE iban = ?';

    connection.query(queryCuenta, [iban], function (err, results) {
      if (err) {
        reject({ success: false, message: 'Error al consultar la cuenta', error: err });
        return;
      }

      if (results.length === 0) {
        reject({ success: false, message: `Cuenta con IBAN ${iban} no encontrada o no activa` });
        return;
      }

      const id_cuenta = results[0].id;

      // Obtener número de transacciones del mismo tipo para generar la referencia
      const queryCount = 'SELECT COUNT(*) AS total FROM Transacciones WHERE tipo_transaccion = ?';

      connection.query(queryCount, [tipo_transaccion], function (errCount, countResult) {
        if (errCount) {
          reject({ success: false, message: 'Error al contar transacciones', error: errCount });
          return;
        }

        const count = countResult[0].total + 1;

        const prefixMap = {
          retiro: 'RET',
          deposito: 'DEP',
          transferencia: 'TRF'
        };

        const prefix = prefixMap[tipo_transaccion] || 'XXX';
        const numero = String(count).padStart(3, '0');
        const referencia = `${prefix}${numero}`;

        console.log("Referencia generada:", referencia);

        // Insertar transacción
        const queryInsert = `
          INSERT INTO Transacciones 
          (id_cuenta, tipo_transaccion, cantidad, codigo_moneda, descripcion, referencia, estado) 
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
          id_cuenta,
          tipo_transaccion,
          cantidad,
          codigo_moneda,
          concepto || null,
          referencia,
          estadoFinal
        ];

        connection.query(queryInsert, values, function (errInsert, result) {
          if (errInsert) {
            reject({ success: false, message: 'Error al crear la transacción', error: errInsert });
          } else {
            resolve({
              success: true,
              message: 'Transacción creada correctamente',
              transaccion: {
                id_transaccion: result.insertId,
                referencia,
                iban,
                tipo_transaccion,
                cantidad,
                codigo_moneda,
                concepto: concepto || null,
                estado: estadoFinal,
                fecha_transaccion: new Date().toISOString()
              }
            });
          }
        });
      });
    });
  });
};


/**
 * Consulta la transaccion realizada por el cliente (escogiendo la cuenta)
 *
 * iban Integer 
 * returns Transaccion
 **/
exports.transaccionConsultar = function(iban) {
  return new Promise(function (resolve, reject) {
       const query = `
          SELECT t.*
          FROM Transacciones t
          INNER JOIN Cuenta c ON t.id_cuenta = c.id
          WHERE c.iban = ?
          ORDER BY t.fecha_transaccion DESC
          LIMIT 1
        `;
        connection.query(query, [iban], function (err, results) {
            if (err) {
                reject({ success: false, message: "Error al consultar la transaccion", error: err });
            } else if (results.length > 0){
              //Asi demuestra todas las transacciones
              resolve(results[0]);

              //Con resolve(results[0]) se enseña solo la primera referencia
            } else {
                resolve({ success: false, message: "Transaccion no encontrada" });
            }
        });
    });
}

