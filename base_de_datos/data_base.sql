-- Crear la base de datos
CREATE DATABASE Banco CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

-- Usar la base de datos
USE Banco;

-- Tabla de Clientes
CREATE TABLE Cliente (
    id int NOT NULL AUTO_INCREMENT,
    dni VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    direccion VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    estado_empleo VARCHAR(20) CHECK (estado_empleo IN ('empleado', 'desempleado', 'jubilado')),
    email VARCHAR(100),
    PRIMARY KEY (id)
);

-- Tabla de Nóminas
CREATE TABLE Nomina (
    id INT PRIMARY KEY AUTO_INCREMENT,
    dni VARCHAR(20) NOT NULL,
    cantidad DECIMAL(10,2) NOT NULL,
    fecha DATE NOT NULL,
    empresa VARCHAR(100),
    FOREIGN KEY (dni) REFERENCES Cliente(dni) ON DELETE CASCADE
);

-- Tabla de Monedas
CREATE TABLE Moneda (
    id int NOT NULL AUTO_INCREMENT,
    codigo_moneda VARCHAR(3) NOT NULL UNIQUE,
    nombre VARCHAR(50) NOT NULL,
    activa BOOLEAN DEFAULT TRUE,
    PRIMARY KEY (id)
);

-- Tabla de Cuentas
CREATE TABLE Cuenta (
    id int NOT NULL AUTO_INCREMENT,
    iban VARCHAR(34) NOT NULL UNIQUE,
    dni VARCHAR(20) NOT NULL,
    saldo DECIMAL(15, 2) NOT NULL,
    tipo VARCHAR(50),
    codigo_moneda VARCHAR(3) NOT NULL,
    estado VARCHAR(20) CHECK (estado IN ('activa', 'inactiva', 'bloqueada')),
    PRIMARY KEY (id),
    FOREIGN KEY (codigo_moneda) REFERENCES Moneda(codigo_moneda) ON DELETE RESTRICT,
    FOREIGN KEY (dni) REFERENCES Cliente(dni) ON DELETE CASCADE
);

-- Tabla de Transacciones
CREATE TABLE Transacciones (
    id_transaccion INT PRIMARY KEY AUTO_INCREMENT,
    id_cuenta INT NOT NULL,
    tipo_transaccion ENUM('deposito', 'retiro', 'transferencia') NOT NULL,
    cantidad DECIMAL(15,2) NOT NULL,
    codigo_moneda VARCHAR(3) NOT NULL,
    origen_fondos TEXT,
    fecha_transaccion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    estado ENUM('pendiente', 'completada', 'rechazada') DEFAULT 'pendiente',
    referencia VARCHAR(50),
    descripcion TEXT,
    FOREIGN KEY (id_cuenta) REFERENCES Cuenta(id) ON DELETE RESTRICT,
    FOREIGN KEY (codigo_moneda) REFERENCES Moneda(codigo_moneda) ON DELETE RESTRICT
);

-- Tabla de Préstamos
CREATE TABLE Prestamo (
    id int NOT NULL AUTO_INCREMENT,
    idPrestamo VARCHAR(30) NOT NULL UNIQUE,
    dni VARCHAR(20) NOT NULL,
    monto DECIMAL(15, 2) NOT NULL,
    tasaInteres FLOAT NOT NULL,
    plazo INT NOT NULL,
    estado VARCHAR(20) CHECK (estado IN ('activo', 'pagado', 'embargado')),
    PRIMARY KEY (id),
    FOREIGN KEY (dni) REFERENCES Cliente(dni) ON DELETE CASCADE
);

-- Tabla de Clientes Ajenos
CREATE TABLE ClienteAjeno (
    id int NOT NULL AUTO_INCREMENT,
    iban VARCHAR(34) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    PRIMARY KEY (id)
);

-- Tabla de Transferencias
CREATE TABLE Transferencia (
    id int NOT NULL AUTO_INCREMENT,
    idTransferencia VARCHAR(30) NOT NULL UNIQUE,
    dni VARCHAR(20) NOT NULL,
    iban VARCHAR(34) NOT NULL,
    monto DECIMAL(15, 2) NOT NULL,
    tarifa FLOAT NOT NULL,
    fecha_transferencia TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    FOREIGN KEY (dni) REFERENCES Cliente(dni) ON DELETE CASCADE,
    FOREIGN KEY (iban) REFERENCES ClienteAjeno(iban) ON DELETE RESTRICT
);

-- Tabla de Domiciliaciones
CREATE TABLE Domiciliacion (
    id_solicitud INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    id_cuenta INT NOT NULL,
    fecha_solicitud TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    estado_solicitud ENUM('pendiente', 'validando', 'aprobada', 'rechazada', 'error') DEFAULT 'pendiente',
    observaciones TEXT,
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id) ON DELETE CASCADE,
    FOREIGN KEY (id_cuenta) REFERENCES Cuenta(id) ON DELETE CASCADE
);

-- Tabla de Tarifas
CREATE TABLE Tarifa (
    id int NOT NULL AUTO_INCREMENT,
    idTarifa VARCHAR(30) NOT NULL UNIQUE,
    valor DECIMAL(10, 2) NOT NULL,
    descripcion TEXT,
    PRIMARY KEY (id)
);

-- Tabla de Notificaciones
CREATE TABLE Notificacion (
    id_notificacion INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    tipo_notificacion ENUM('error', 'exito', 'informacion', 'advertencia') NOT NULL,
    asunto VARCHAR(200) NOT NULL,
    mensaje TEXT NOT NULL,
    fecha_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    enviado BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id) ON DELETE CASCADE
);

-- Tabla de Condiciones
CREATE TABLE Condicion (
    id int NOT NULL AUTO_INCREMENT,
    idCondicion VARCHAR(30) NOT NULL UNIQUE,
    descripcion TEXT,
    PRIMARY KEY (id)
);

-- Tabla de Avales
CREATE TABLE Aval (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    dni VARCHAR(20) NOT NULL,
    telefono VARCHAR(20),
    direccion VARCHAR(255),
    email VARCHAR(100)
);

-- Tabla de Relación Préstamo-Aval
CREATE TABLE Prestamo_Aval (
    id INT PRIMARY KEY AUTO_INCREMENT,
    idPrestamo VARCHAR(30) NOT NULL,
    idAval INT NOT NULL,
    tipo_garantia VARCHAR(50), 
    FOREIGN KEY (idPrestamo) REFERENCES Prestamo(idPrestamo) ON DELETE CASCADE,
    FOREIGN KEY (idAval) REFERENCES Aval(id) ON DELETE CASCADE
);

-- Tabla de Validaciones
CREATE TABLE Validaciones (
    id_validacion INT PRIMARY KEY AUTO_INCREMENT,
    tipo_validacion ENUM('datos_cliente', 'saldo', 'origen_fondos', 'historial_transacciones', 'limite_deposito', 'tipo_moneda') NOT NULL,
    resultado BOOLEAN NOT NULL,
    detalles TEXT,
    fecha_validacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de Límites de Depósito
CREATE TABLE Limites_Deposito (
    id_limite INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    codigo_moneda VARCHAR(3) NOT NULL,
    limite_diario DECIMAL(15,2),
    limite_mensual DECIMAL(15,2),
    limite_anual DECIMAL(15,2),
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id) ON DELETE CASCADE,
    FOREIGN KEY (codigo_moneda) REFERENCES Moneda(codigo_moneda) ON DELETE RESTRICT,
    UNIQUE(id_cliente, codigo_moneda)
);

-- Tabla de Informes
CREATE TABLE Informe (
    id int NOT NULL AUTO_INCREMENT,
    idInforme VARCHAR(30) NOT NULL UNIQUE,
    tipo_informe ENUM('domiciliacion', 'validacion', 'transaccion', 'ingreso', 'retiro', 'prestamo') NOT NULL,
    fechaGeneracion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    formato VARCHAR(10),
    contenido MEDIUMTEXT,
    PRIMARY KEY (id)
);
