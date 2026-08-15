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
    console.log("Notificaciones operativo!");
});

var nodemailer = require('nodemailer');


var transporter = nodemailer.createTransport({
    host: "localhost",
    port: 2525
});

function sendEmail(email, subject, message, callback) {

    var mailOptions = {
        from: 'gestionbancaria@gmail.com', 
        to: email,
        subject: subject,
        text: message
    };

    transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
            console.error('Error sending email:', error);
            callback(error, null);
        } else {
            console.log('Email sent successfully:', info.response);
            callback(null, info);
        }
    });
}

/**
 * Envía una notificación al cliente
 *
 * body NotificacionGeneral 
 * no response value expected for this operation
 **/
exports.enviarNotificacion = function(body) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Notifica la concesión de un préstamo al cliente
 *
 * body NotificacionConcesionPrestamoBody 
 * no response value expected for this operation
 **/
exports.notificarConcesionPrestamo = function(body) {
  return new Promise(function(resolve, reject) {
    const { dni, idPrestamo, mensaje } = body;

    if (!dni || !idPrestamo || !mensaje) {
      return resolve({
        success: false,
        message: "Faltan datos obligatorios en la notificación (dni, idPrestamo o mensaje)."
      });
    }

    const query = 'SELECT email, nombre FROM Cliente WHERE dni = ?';

    connection.query(query, [dni], function(err, results) {
      if (err) {
        return reject({ success: false, message: "Error en la base de datos", error: err });
      }
      if (results.length === 0) {
        return resolve({ success: false, message: "Cliente no encontrado con el DNI proporcionado." });
      }

      const { email, nombre } = results[0];
      const asunto = `Concesión del préstamo ${idPrestamo}`;

      sendEmail(email, asunto, mensaje, (emailErr) => {
        if (emailErr) {
          return reject({ success: false, message: "Error al enviar el correo", error: emailErr });
        }
        resolve({ success: true, message: "Notificación de concesión enviada correctamente" });
      });
    });
  });
};



/**
 * Notifica la denegación de un préstamo al cliente
 *
 * body NotificacionDenegacionPrestamoBody 
 * no response value expected for this operation
 **/
exports.notificarDenegacionPrestamo = function(body) {
  return new Promise(function(resolve, reject) {
    const { dni, idPrestamo, mensaje } = body;

    if (!dni || !idPrestamo || !mensaje) {
      return resolve({
        success: false,
        message: "Faltan datos obligatorios en la notificación (dni, idPrestamo o mensaje)."
      });
    }

    const query = 'SELECT email, nombre FROM Cliente WHERE dni = ?';

    connection.query(query, [dni], function(err, results) {
      if (err) {
        return reject({ success: false, message: "Error en la base de datos", error: err });
      }
      if (results.length === 0) {
        return resolve({ success: false, message: "Cliente no encontrado con el DNI proporcionado." });
      }

      const { email, nombre } = results[0];
      const asunto = `Denegación del préstamo ${idPrestamo}`;

      sendEmail(email, asunto, mensaje, (emailErr) => {
        if (emailErr) {
          return reject({ success: false, message: "Error al enviar el correo", error: emailErr });
        }
        resolve({ success: true, message: "Notificación de denegación enviada correctamente" });
      });
    });
  });
};




//Notificaciones transaccion comprobar

/**
 * Notificar que la transaccion tuvo error
 *
 * body NotificacionErrorBody 
 * no response value expected for this operation
 **/
exports.notificarErrorTransaccion = function (body) {
  return new Promise(function (resolve, reject) {
    const { descripcionError, iban, mensaje } = body; 

    const query = `
      SELECT c.email, c.id AS id_cliente, c.nombre
      FROM Cuenta cu
      JOIN Cliente c ON cu.dni = c.dni
      WHERE cu.iban = ?`;

    connection.query(query, [iban], function (err, results) {
      if (err) {
        return reject({ success: false, message: "Error en la base de datos", descripcionError: err });
      }

      if (results.length === 0) {
        return reject({ 
          success: false, 
          message: "No se encontró el cliente para la transacción con número de IBAN " + iban 
        });
      }

      const { email, id_cliente } = results[0];
      const asunto = descripcionError;
      const mensajeFinal = mensaje;  

      // Enviar correo
      sendEmail(email, "Notificación de transacción con errores", mensajeFinal, (emailErr) => {
        if (emailErr) {
          return reject({ success: false, message: "Error al enviar el correo", descripcionError: emailErr });
        }

        // Insertar en la tabla Notificacion
        const insertQuery = `
          INSERT INTO Notificacion (id_cliente, tipo_notificacion, asunto, mensaje, enviado)
          VALUES (?, 'error', ?, ?, TRUE)`;

        connection.query(insertQuery, [id_cliente, asunto, mensajeFinal], (insertErr) => {
          if (insertErr) {
            console.error("Error insertando notificación:", insertErr);
            return reject({ success: false, message: "Correo enviado pero no se pudo registrar la notificación", error: insertErr });
          }

          resolve({ success: true, message: "Error notificado y registrado correctamente" });
        });
      });
    });
  });
};


/**
 * Notificar que la transaccion fue un exito
 *
 * body NotificacionExitoBody 
 * no response value expected for this operation
 **/
exports.notificarExitoTransaccion = function (body) {
  return new Promise(function (resolve, reject) {
    const { iban } = body;

    if (!iban) {
      return reject({
        success: false,
        message: "Falta el campo requerido: iban"
      });
    }

    // Obtener la última transacción asociada al IBAN
    const query = `
      SELECT t.id_transaccion, c.email, c.nombre, c.id AS id_cliente, t.descripcion 
      FROM Transacciones t 
      JOIN Cuenta cu ON t.id_cuenta = cu.id 
      JOIN Cliente c ON cu.dni = c.dni 
      WHERE cu.iban = ?
      ORDER BY t.fecha_transaccion DESC
      LIMIT 1
    `;

    connection.query(query, [iban], function (err, results) {
      if (err) {
        return reject({ success: false, message: "Error en la consulta", error: err });
      }

      if (results.length === 0) {
        return resolve({ success: false, message: "No se encontró ninguna transacción para el IBAN proporcionado" });
      }

      const row = results[0];
      const mensaje = `Transacción realizada con éxito por el usuario ${row.nombre}`;
      const asunto = row.descripcion || 'Transacción exitosa';

      // Enviar correo
      sendEmail(row.email, "Notificación de transacción con éxito", mensaje, (emailErr) => {
        if (emailErr) {
          return reject({ success: false, message: "Error al enviar el correo", error: emailErr });
        }

        // Insertar notificación
        const insertQuery = `
          INSERT INTO Notificacion (id_cliente, tipo_notificacion, asunto, mensaje, enviado)
          VALUES (?, 'exito', ?, ?, TRUE)
        `;

        connection.query(insertQuery, [row.id_cliente, asunto, mensaje], (insertErr) => {
          if (insertErr) {
            return reject({ success: false, message: "Correo enviado pero no se pudo registrar la notificación", error: insertErr });
          }

          // Actualizar estado de la última transacción al 'completado' según el IBAN
          const updateQuery = `
            UPDATE Transacciones t
            JOIN (
              SELECT t2.id_transaccion
              FROM Transacciones t2
              JOIN Cuenta cu ON t2.id_cuenta = cu.id
              WHERE cu.iban = ?
              ORDER BY t2.fecha_transaccion DESC
              LIMIT 1
            ) sub ON t.id_transaccion = sub.id_transaccion
            SET t.estado = 'completada'
          `;

          connection.query(updateQuery, [iban], (updateErr) => {
            if (updateErr) {
              return reject({ success: false, message: "Notificación registrada, pero error al actualizar el estado de la transacción", error: updateErr });
            }

            resolve({ success: true, message: "Notificación enviada, registrada y transacción actualizada correctamente" });
          });
        });
      });
    });
  });
};
