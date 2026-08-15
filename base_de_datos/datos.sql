-- Datos de ejemplo para la base de datos Banco
USE Banco;

-- Insertar Monedas (ya incluidas en el script original, pero añadiendo más)
INSERT INTO Moneda (codigo_moneda, nombre, activa) VALUES 
('EUR', 'Euro', TRUE),
('USD', 'Dólar Estadounidense', TRUE),
('GBP', 'Libra Esterlina', TRUE),
('JPY', 'Yen Japonés', TRUE),
('CHF', 'Franco Suizo', TRUE);

-- Insertar Clientes
INSERT INTO Cliente (dni, nombre, apellidos, direccion, telefono, estado_empleo, email) VALUES 
('79818344H', 'Juan', 'García García', 'Calle Mayor 12, Madrid', '666111222', 'empleado', 'juan.garcia@email.com'),
('26173640P', 'María', 'López Torres', 'Av. Catalunya 45, Barcelona', '666333444', 'empleado', 'maria.lopez@email.com'),
('08696042H', 'Anna', 'Jover Espi', 'Calle Alicante 8, Benidorm', '666555666', 'empleado', 'anna.jover@email.com'),
('94918740V', 'Jorge', 'Ruiz Santos', 'Av. del Mar 45, Valencia', '600123987', 'empleado', 'jorge.ruiz@email.com'),
('83992559D', 'Laura', 'Sánchez Gómez', 'Calle Sol 23, Sevilla', '666777888', 'empleado', 'laura.sanchez@email.com'),
('06948681J', 'Pedro', 'Martín Díaz', 'Plaza España 1, Granada', '666999000', 'jubilado', 'pedro.martin@email.com'),
('40343287E', 'Carmen', 'Rodríguez Pérez', 'Calle Luna 15, Valencia', '666111333', 'desempleado', 'carmen.rodriguez@email.com'),
('11643765S', 'Alberto', 'Fernández López', 'Av. Libertad 67, Málaga', '666222444', 'empleado', 'alberto.fernandez@email.com');

-- Insertar Nóminas
INSERT INTO Nomina (dni, cantidad, fecha, empresa) VALUES 
('79818344H', 2500.00, '2025-03-01', 'TechCorp S.L.'),
('79818344H', 2500.00, '2025-02-01', 'TechCorp S.L.'),
('26173640P', 3200.50, '2025-03-01', 'Banco Santander'),
('26173640P', 3200.50, '2025-02-01', 'Banco Santander'),
('08696042H', 1800.75, '2025-03-01', 'Hotel Sol'),
('08696042H', 1800.75, '2025-02-01', 'Hotel Sol'),
('83992559D', 2100.00, '2025-03-01', 'Telefónica'),
('11643765S', 2800.25, '2025-03-01', 'BBVA');

-- Insertar Cuentas
INSERT INTO Cuenta (iban, dni, saldo, tipo, codigo_moneda, estado) VALUES 
('ES9820385778983000760236', '79818344H', 5500.00, 'Cuenta Corriente', 'EUR', 'activa'),
('ES8823100001180000012345', '26173640P', 8250.00, 'Cuenta Corriente', 'EUR', 'activa'),
('ES7100301234567890123456', '08696042H', 3500.75, 'Cuenta Corriente', 'EUR', 'activa'),
('ES6621000418401234567891', '94918740V', 15000.00, 'Cuenta Corriente', 'EUR', 'activa'),
('ES3520959812341234567890', '83992559D', 2100.50, 'Cuenta Corriente', 'EUR', 'activa'),
('ES9400491500051234567892', '06948681J', 45000.00, 'Cuenta Corriente', 'EUR', 'activa'),
('ES6300301234561234567892', '40343287E', 800.00, 'Cuenta Corriente', 'EUR', 'bloqueada'),
('ES7620959834567890123456', '11643765S', 12500.00, 'Cuenta Corriente', 'EUR', 'inactiva')

-- Insertar Transacciones
INSERT INTO Transacciones (id_cuenta, tipo_transaccion, cantidad, codigo_moneda, fecha_transaccion, estado, referencia, descripcion) VALUES 
(1, 'deposito', 500.00, 'EUR', '2025-03-15 10:30:00', 'completada', 'DEP001', 'Depósito en efectivo'),
(1, 'retiro', 200.00, 'EUR', '2025-03-16 14:20:00', 'completada', 'RET001', 'Retirada en cajero'),
(2, 'transferencia', 300.00, 'EUR', '2025-03-17 11:45:00', 'completada', 'TRF001', 'Transferencia a tercero'),
(3, 'deposito', 1000.00, 'EUR', '2025-03-18 09:15:00', 'completada', 'DEP002', 'Ingreso nómina'),
(4, 'retiro', 500.00, 'EUR', '2025-03-19 16:30:00', 'completada', 'RET002', 'Pago alquiler'),
(5, 'transferencia', 150.00, 'EUR', '2025-03-20 13:00:00', 'pendiente', 'TRF002', 'Pago servicios');

-- Insertar Préstamos
INSERT INTO Prestamo (idPrestamo, dni, monto, tasaInteres, plazo, estado) VALUES 
('PRE001', '79818344H', 10000.00, 5.5, 24, 'activo'),
('PRE002', '26173640P', 25000.00, 4.8, 36, 'activo'),
('PRE003', '08696042H', 8000.00, 6.2, 18, 'activo'),
('PRE004', '83992559D', 15000.00, 5.0, 30, 'pagado'),
('PRE005', '11643765S', 20000.00, 5.5, 24, 'activo');

-- Insertar Clientes Ajenos (de otros bancos)
INSERT INTO ClienteAjeno (iban, nombre, apellidos) VALUES 
('FR7612345678901234567890', 'Pierre', 'Dubois'),
('DE89370400440532013000', 'Hans', 'Mueller'),
('IT60X0542811101000000123456', 'Marco', 'Rossi'),
('GB29NWBK60161331926819', 'John', 'Smith'),
('PT50000201231234567890154', 'João', 'Silva');

-- Insertar Transferencias
INSERT INTO Transferencia (idTransferencia, dni, iban, monto, tarifa, fecha_transferencia) VALUES 
('TRF001', '79818344H', 'FR7612345678901234567890', 1000.00, 15.00, '2025-03-15 14:30:00'),
('TRF002', '26173640P', 'DE89370400440532013000', 2500.00, 15.00, '2025-03-16 10:15:00'),
('TRF003', '08696042H', 'IT60X0542811101000000123456', 500.00, 15.00, '2025-03-17 16:20:00'),
('TRF004', '83992559D', 'GB29NWBK60161331926819', 750.00, 15.00, '2025-03-18 11:45:00');

-- Insertar Domiciliaciones
INSERT INTO Domiciliacion (id_cliente, id_cuenta, fecha_solicitud, estado_solicitud, observaciones) VALUES 
(1, 1, '2025-03-01 09:00:00', 'aprobada', 'Domiciliación de recibo telefónico'),
(2, 2, '2025-03-02 10:30:00', 'aprobada', 'Domiciliación de recibo eléctrico'),
(3, 3, '2025-03-03 11:15:00', 'pendiente', 'Domiciliación de recibo de agua'),
(4, 4, '2025-03-04 14:20:00', 'aprobada', 'Domiciliación de hipoteca'),
(5, 5, '2025-03-05 16:45:00', 'rechazada', 'Saldo insuficiente');

-- Insertar Tarifas
INSERT INTO Tarifa (idTarifa, valor, descripcion) VALUES 
('TAR001', 0.50, 'Transferencia nacional'),
('TAR002', 15.00, 'Transferencia internacional'),
('TAR003', 2.50, 'Cambio de moneda'),
('TAR004', 1.00, 'Consulta de saldo en cajero'),
('TAR005', 5.00, 'Emisión de extracto');

-- Insertar Notificaciones
INSERT INTO Notificacion (id_cliente, tipo_notificacion, asunto, mensaje, fecha_envio, enviado) VALUES 
(1, 'informacion', 'Préstamo aprobado', 'Su solicitud de préstamo ha sido aprobada', '2025-03-15 09:00:00', TRUE),
(2, 'exito', 'Transferencia completada', 'Transferencia de 2500€ completada exitosamente', '2025-03-16 10:20:00', TRUE),
(3, 'advertencia', 'Saldo bajo', 'Su saldo está por debajo de 500€', '2025-03-17 12:00:00', TRUE),
(4, 'error', 'Pago rechazado', 'El pago no pudo ser procesado por fondos insuficientes', '2025-03-18 14:30:00', TRUE),
(5, 'informacion', 'Cambio de PIN', 'Su PIN ha sido cambiado exitosamente', '2025-03-19 11:15:00', TRUE);

-- Insertar Condiciones
INSERT INTO Condicion (idCondicion, descripcion) VALUES 
('COND001', 'Para préstamos personales: ingresos mínimos de 1500€/mes'),
('COND002', 'Para hipotecas: ahorro previo mínimo del 20% del valor'),
('COND003', 'Para tarjetas de crédito: antigüedad laboral mínima 6 meses'),
('COND004', 'Para cuentas premium: saldo promedio mínimo de 10,000€'),
('COND005', 'Para préstamos empresariales: años de actividad comercial mínimo 2 años');

-- Insertar Avales
INSERT INTO Aval (nombre, dni, telefono, direccion, email) VALUES 
('Carlos Aval Pérez', '11111111A', '666000111', 'Calle Aval 1, Madrid', 'carlos.aval@email.com'),
('Ana Aval García', '22222222B', '666000222', 'Calle Aval 2, Barcelona', 'ana.aval@email.com'),
('Jorge Aval Martín', '94918740V', '600123987', 'Av. del Mar 45, Valencia', 'jorge.aval@email.com'),
('Luis Aval López', '33333333C', '666000333', 'Calle Aval 3, Sevilla', 'luis.aval@email.com'),
('Elena Aval Ruiz', '44444444D', '666000444', 'Calle Aval 4, Valencia', 'elena.aval@email.com');

-- Insertar Relaciones Préstamo-Aval
INSERT INTO Prestamo_Aval (idPrestamo, idAval, tipo_garantia) VALUES 
('PRE001', 1, 'personal'),
('PRE002', 2, 'hipotecaria'),
('PRE003', 3, 'personal'),
('PRE005', 4, 'empresarial'),
('PRE001', 5, 'personal');

-- Insertar Validaciones
INSERT INTO Validaciones (tipo_validacion, resultado, detalles, fecha_validacion) VALUES 
('datos_cliente', TRUE, 'Documentación completa y verificada', '2025-03-15 10:00:00'),
('saldo', TRUE, 'Saldo suficiente para operación', '2025-03-15 10:05:00'),
('origen_fondos', TRUE, 'Origen legítimo confirmado', '2025-03-15 10:10:00'),
('datos_cliente', FALSE, 'Falta comprobante de ingresos', '2025-03-16 11:00:00'),
('tipo_moneda', TRUE, 'Moneda aceptada por el sistema', '2025-03-16 11:05:00');

-- Insertar Límites de Depósito
INSERT INTO Limites_Deposito (id_cliente, codigo_moneda, limite_diario, limite_mensual, limite_anual, fecha_actualizacion) VALUES 
(1, 'EUR', 5000.00, 20000.00, 100000.00, '2025-03-01 09:00:00'),
(2, 'EUR', 10000.00, 50000.00, 200000.00, '2025-03-01 09:00:00'),
(3, 'EUR', 3000.00, 15000.00, 50000.00, '2025-03-01 09:00:00'),
(4, 'EUR', 15000.00, 75000.00, 300000.00, '2025-03-01 09:00:00'),
(5, 'EUR', 5000.00, 20000.00, 100000.00, '2025-03-01 09:00:00');

-- Insertar Informes
INSERT INTO Informe (idInforme, tipo_informe, fechaGeneracion, formato, contenido) VALUES 
('INF001', 'transaccion', '2025-03-15 15:00:00', 'pdf', NULL),
('INF002', 'prestamo', '2025-03-16 16:00:00', 'pdf', NULL),
('INF003', 'domiciliacion', '2025-03-17 17:00:00', 'pdf', NULL),
('INF004', 'validacion', '2025-03-18 18:00:00', 'pdf', NULL),
('INF005', 'ingreso', '2025-03-19 19:00:00', 'pdf', NULL);


