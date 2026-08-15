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
    console.log("Informe operativo!");
});

/**
 * Genera un Informe para la concesión de un préstamo
 *
 * body InformeConcesionPrestamoBody 
 * returns Informe
 **/
exports.generarInformeConcesionPrestamo = function(body) {
  return new Promise(function(resolve, reject) {
    const { clienteId, detallesConcesion } = body;

    if (!clienteId || !detallesConcesion) {
      return resolve({
        success: false,
        message: "Faltan datos obligatorios: clienteId o detallesConcesion."
      });
    }

    // Generar ID de informe único (ej: INF-20250517-1684393020000)
    const idInforme = `INF-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Date.now()}`;
    const tipo_informe = 'prestamo';
    const formato = 'txt'; // o 'pdf' si lo deseas
    const contenido = `Cliente: ${clienteId}\n\n${detallesConcesion}`;

    const query = `
      INSERT INTO Informe (idInforme, tipo_informe, formato, contenido)
      VALUES (?, ?, ?, ?)
    `;

    const values = [idInforme, tipo_informe, formato, contenido];

    connection.query(query, values, function(err, result) {
      if (err) {
        return reject({
          success: false,
          message: "Error al generar el informe",
          error: err
        });
      }

      resolve({
        success: true,
        message: "Informe generado correctamente",
        idInforme: idInforme,
        descripcion: "Informe de concesión de préstamo"
      });
    });
  });
};


/**
 * Genera un Informe para la denegación de un préstamo
 *
 * body InformeDenegacionPrestamoBody 
 * returns Informe
 **/
exports.generarInformeDenegacionPrestamo = function(body) {
  return new Promise(function(resolve, reject) {
    const { clienteId, detallesDenegacion } = body;

    if (!clienteId || !detallesDenegacion) {
      return resolve({
        success: false,
        message: "Faltan datos obligatorios: clienteId o detallesDenegacion."
      });
    }

    const idInforme = `INF-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Date.now()}`;
    const tipo_informe = 'prestamo';
    const formato = 'txt';
    const contenido = `Cliente: ${clienteId}\n\nSu solicitud de préstamo ha sido denegada.\nMotivo: ${detallesDenegacion}`;

    const query = `
      INSERT INTO Informe (idInforme, tipo_informe, formato, contenido)
      VALUES (?, ?, ?, ?)
    `;

    const values = [idInforme, tipo_informe, formato, contenido];

    connection.query(query, values, function(err, result) {
      if (err) {
        return reject({
          success: false,
          message: "Error al generar el informe de denegación",
          error: err
        });
      }

      resolve({
        success: true,
        message: "Informe de denegación generado correctamente",
        idInforme: idInforme,
        descripcion: "Informe de denegación de préstamo"
      });
    });
  });
};

//Informe pasandole el id de la transaccion y la descripcion de la misma

//Se cambiara el paso del idInforme con alguna libreria o alguna generacion de numeros

/**
 * Informe de la transaccion
 *
 * body InformeBody 
 * returns Informe
 **/
exports.informeTransaccion = function (body) {
  return new Promise(function (resolve, reject) {
    const { tipo_informe, descripcion } = body;

    if (!tipo_informe || !descripcion) {
      return reject({
        success: false,
        message: "Faltan campos requeridos: tipo_informe o descripcion"
      });
    }

    const tipo = tipo_informe.toLowerCase();
    const tiposValidos = ['retiro', 'deposito', 'transferencia'];

    if (!tiposValidos.includes(tipo)) {
      return reject({
        success: false,
        message: `Tipo de informe inválido: ${tipo_informe}`
      });
    }

    // Buscar el último idInforme con formato INF###
    const queryUltimo = `
      SELECT idInforme 
      FROM Informe 
      WHERE idInforme LIKE 'INF%' 
      ORDER BY idInforme DESC 
      LIMIT 1
    `;

    connection.query(queryUltimo, function (errUltimo, resUltimo) {
      if (errUltimo) {
        return reject({ success: false, message: "Error al obtener último idInforme", error: errUltimo });
      }

      let nuevoNumero = 1;

      if (resUltimo.length > 0) {
        const ultimoId = resUltimo[0].idInforme;
        const numero = parseInt(ultimoId.substring(3), 10);
        if (!isNaN(numero)) {
          nuevoNumero = numero + 1;
        }
      }

      const nuevoIdInforme = `INF${String(nuevoNumero).padStart(3, '0')}`;

      // Insertar nuevo informe
      const insertQuery = `
        INSERT INTO Informe (idInforme, tipo_informe, formato, contenido)
        VALUES (?, ?, 'pdf', ?)
      `;

      connection.query(insertQuery, [nuevoIdInforme, tipo, descripcion], function (insertErr, insertRes) {
        if (insertErr) {
          return reject({ success: false, message: "Error al guardar el informe", error: insertErr });
        }

        resolve({
          success: true,
          idInforme: nuevoIdInforme,
          tipo_informe: tipo,
          formato: 'pdf',
          contenido: descripcion,
          mensaje: "Informe generado y guardado correctamente"
        });
      });
    });
  });
}
