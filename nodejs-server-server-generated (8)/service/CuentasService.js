const validaciones = require('../utils/validaciones');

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
    console.log("Cuentas operativo!");
});

// NOTA: REQUIERE UN IMPORTE PARA ACTUALIZAR EL SALDO (300, -300, 0, etc.) Añade o quita dinero, no lo establece

/**
 * Actualiza el saldo de la cuenta del cliente
 *
 * body { saldo: number, moneda: string }
 * dni String DNI del Cliente
 * iban String IBAN de la cuenta a actualizar
 * returns { mensaje: string }
 **/
exports.actualizarSaldoCuenta = function (body, dni) {
  return new Promise(function (resolve, reject) {
    const { cantidad } = body;

    // Validar entrada
    if (!dni) {
      return reject({ status: 400, message: "Debe proporcionar el DNI del cliente." });
    }

    if (typeof cantidad !== 'number' || isNaN(cantidad)) {
      return reject({ status: 400, message: "Debe proporcionar una cantidad válida." });
    }

    const validoDNI = validaciones.validarDNI(dni);
        if (!validoDNI) {
            return reject({ status: 422, message: "El formato del DNI es incorrecto." });
        }

    // SQL para restar el saldo
    const sql = `UPDATE Cuenta SET saldo = saldo - ? WHERE dni = ?`;

    connection.query(sql, [cantidad, dni], function (err, result) {
      if (err) return reject({ status: 400, message: err.message });

      if (result.affectedRows === 0) {
        return resolve({ mensaje: "No se encontró la cuenta para el cliente indicado." });
      }

      resolve({ mensaje: "Saldo actualizado correctamente." });
    });
  });
};
/**
 * Comprueba los datos de las cuentas de clientes
 *
 * dni String DNI del cliente para consultar sus cuentas específicas
 * returns List
 **/
exports.comprobarDatosCuentas = function (dni) {
    return new Promise(function (resolve, reject) {
        if (!dni) {
            return reject({ status: 400, message: "Debe proporcionar el DNI del cliente." });
        }

        const validoDNI = validaciones.validarDNI(dni);
        if (!validoDNI) {
            return reject({ status: 422, message: "El formato del DNI es incorrecto." });
        }

        const sql = `SELECT tipo, estado, iban, codigo_moneda AS moneda, saldo, dni FROM Cuenta WHERE dni = ?`;
        connection.query(sql, [dni], function (err, results) {
            if (err) return reject({ status: 400, message: err.message });
            resolve(results);
        });
    });
};

/**
 * Consulta el saldo de la cuenta del cliente
 *
 * dni String DNI para obtener la cuenta del cliente
 * iban String IBAN de la cuenta a consultar
 * returns Cuenta
 **/
exports.consultaSaldoCuenta = function (dni, iban) {
    return new Promise(function (resolve, reject) {
        // Validar IBAN antes de consultar la base de datos
        if (!iban) {
            return reject({ status: 400, message: "Debe proporcionar el IBAN de la cuenta." });
        }
        // Validar DNI antes de consultar la base de datos
        if (!dni) {
            return reject({ status: 400, message: "Debe proporcionar el DNI del cliente." });
        }
        const { valido, iban: ibanCorregido } = validaciones.validarIBAN(iban);
        const {valido: validoDNI} = validaciones.validarDNI(dni);
        if (!validoDNI) {
            return reject({ status: 422, message: "El formato del DNI es incorrecto." });
        }
        if (!valido) {
            return reject({ status: 422, message: "El formato del IBAN es incorrecto." });
        }
        const sql = `SELECT tipo, estado, iban, codigo_moneda AS moneda, saldo, dni FROM Cuenta WHERE dni = ? AND iban = ? LIMIT 1`;
        connection.query(sql, [dni, iban], function (err, results) {
            if (err) return reject({ status: 400, message: err.message });
            if (results.length === 0) return reject({ status: 404, message: "Cuenta no encontrada" });
            resolve(results[0]);
        });
    });
}

/**
 * Consulta si la cuenta del cliente está activa
 *
 * dni String DNI del Cliente
 * iban String IBAN de la cuenta a consultar
 * returns { mensaje: string }
 **/
exports.consultarCuentaActiva = function (dni, iban) {
    return new Promise(function (resolve, reject) {
        // Validar IBAN antes de consultar la base de datos
        if (!iban) {
            return reject({ status: 400, message: "Debe proporcionar el IBAN de la cuenta." });
        }
        // Validar DNI antes de consultar la base de datos
        if (!dni) {
            return reject({ status: 400, message: "Debe proporcionar el DNI del cliente." });
        }
        const { valido, iban: ibanCorregido } = validaciones.validarIBAN(iban);
        const {valido: validoDNI} = validaciones.validarDNI(dni);
        if (!validoDNI) {
            return reject({ status: 422, message: "El formato del DNI es incorrecto." });
        }
        if (!valido) {
            return reject({ status: 422, message: "El formato del IBAN es incorrecto." });
        }
        const sql = `SELECT estado FROM Cuenta WHERE dni = ? AND iban = ?`;
        connection.query(sql, [dni, ibanCorregido], function (err, results) {
            console.log('Resultado de la query consultarCuentaActiva:', results);
            if (err) return reject({ status: 400, message: err.message });
            if (results.length === 0) {
                return resolve({ mensaje: `La cuenta ${ibanCorregido} no existe o no pertenece al cliente.` });
            }
            if (results[0].estado === 'activa') {
                return resolve({ mensaje: `La cuenta ${ibanCorregido} está activa.` });
            } else {
                return resolve({ mensaje: `La cuenta ${ibanCorregido} no está activa.` });
            }
        });
    });
}

/**
 * Consultar historial de la cuenta del cliente
 *
 * dni String DNI del Cliente
 * returns List
 **/
exports.consultarHistorialCuenta = function (dni, iban) {
    return new Promise(function (resolve, reject) {
        // Validar IBAN antes de consultar la base de datos
        if (!iban) {
            return reject({ status: 400, message: "Debe proporcionar el IBAN de la cuenta." });
        }
        // Validar DNI antes de consultar la base de datos
        if (!dni) {
            return reject({ status: 400, message: "Debe proporcionar el DNI del cliente." });
        }
        const { valido, iban: ibanCorregido } = validaciones.validarIBAN(iban);
        const {valido: validoDNI} = validaciones.validarDNI(dni);
        if (!validoDNI) {
            return reject({ status: 422, message: "El formato del DNI es incorrecto." });
        }
        if (!valido) {
            return reject({ status: 422, message: "El formato del IBAN es incorrecto." });
        }
        // Primero obtener las cuentas del cliente
        const sqlCuentas = `SELECT id, tipo, estado, iban, codigo_moneda AS moneda, saldo, dni FROM Cuenta WHERE dni = ?`;
        connection.query(sqlCuentas, [dni], function (err, cuentas) {
            if (err) return reject({ status: 400, message: err.message });
            if (!cuentas.length) return resolve([]);
            // Para cada cuenta, buscar las transacciones
            const cuentaIds = cuentas.map(c => c.id);
            const sqlTrans = `SELECT * FROM Transacciones WHERE id_cuenta IN (?) ORDER BY fecha_transaccion DESC`;
            connection.query(sqlTrans, [cuentaIds], function (err2, transacciones) {
                if (err2) return reject({ status: 400, message: err2.message });
                // Se puede devolver las cuentas con historial, o solo las transacciones
                // Aquí devolvemos las cuentas con su historial
                const cuentasConHistorial = cuentas.map(cuenta => {
                    return {
                        ...cuenta,
                        historial: transacciones.filter(t => t.id_cuenta === cuenta.id)
                    };
                });
                resolve(cuentasConHistorial);
            });
        });
    });
}