/*
    EL JARDIN - SQL Server
    Ejecutar este archivo completo desde SQL Server Management Studio (SSMS).
    Crea la base de datos y las tablas si todavia no existen.
*/

IF DB_ID(N'el_jardin_restaurante') IS NULL
BEGIN
    CREATE DATABASE [el_jardin_restaurante];
END;
GO

USE [el_jardin_restaurante];
GO

IF OBJECT_ID(N'dbo.usuarios', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.usuarios (
        id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_usuarios PRIMARY KEY,
        usuario NVARCHAR(50) NOT NULL,
        nombre NVARCHAR(120) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        activo BIT NOT NULL CONSTRAINT DF_usuarios_activo DEFAULT (1),
        creado_en DATETIME2(0) NOT NULL CONSTRAINT DF_usuarios_creado DEFAULT (SYSDATETIME()),
        CONSTRAINT UQ_usuarios_usuario UNIQUE (usuario)
    );
END;
GO

IF OBJECT_ID(N'dbo.reservas', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.reservas (
        id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_reservas PRIMARY KEY,
        codigo NVARCHAR(24) NOT NULL,
        nombre NVARCHAR(150) NOT NULL,
        telefono NVARCHAR(30) NULL,
        correo NVARCHAR(150) NOT NULL,
        idioma CHAR(2) NOT NULL CONSTRAINT DF_reservas_idioma DEFAULT ('es'),
        fecha DATE NOT NULL,
        hora TIME(0) NOT NULL,
        personas TINYINT NOT NULL CONSTRAINT DF_reservas_personas DEFAULT (2),
        observaciones NVARCHAR(1200) NULL,
        estado NVARCHAR(20) NOT NULL CONSTRAINT DF_reservas_estado DEFAULT (N'Pendiente'),
        creado_en DATETIME2(0) NOT NULL CONSTRAINT DF_reservas_creado DEFAULT (SYSDATETIME()),
        CONSTRAINT UQ_reservas_codigo UNIQUE (codigo),
        CONSTRAINT CK_reservas_estado CHECK (estado IN (N'Pendiente', N'Confirmada', N'Cancelada')),
        CONSTRAINT CK_reservas_personas CHECK (personas BETWEEN 1 AND 20)
    );
END;
GO

IF NOT EXISTS (
    SELECT 1 FROM sys.indexes
    WHERE name = N'IX_reservas_fecha_hora' AND object_id = OBJECT_ID(N'dbo.reservas')
)
BEGIN
    CREATE INDEX IX_reservas_fecha_hora ON dbo.reservas (fecha, hora);
END;
GO

IF NOT EXISTS (
    SELECT 1 FROM sys.indexes
    WHERE name = N'IX_reservas_estado' AND object_id = OBJECT_ID(N'dbo.reservas')
)
BEGIN
    CREATE INDEX IX_reservas_estado ON dbo.reservas (estado);
END;
GO

IF OBJECT_ID(N'dbo.mensajes', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.mensajes (
        id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_mensajes PRIMARY KEY,
        nombre NVARCHAR(150) NOT NULL,
        correo NVARCHAR(150) NOT NULL,
        telefono NVARCHAR(30) NULL,
        mensaje NVARCHAR(2000) NOT NULL,
        estado NVARCHAR(10) NOT NULL CONSTRAINT DF_mensajes_estado DEFAULT (N'Nuevo'),
        creado_en DATETIME2(0) NOT NULL CONSTRAINT DF_mensajes_creado DEFAULT (SYSDATETIME()),
        CONSTRAINT CK_mensajes_estado CHECK (estado IN (N'Nuevo', N'Leido'))
    );
END;
GO

IF NOT EXISTS (
    SELECT 1 FROM sys.indexes
    WHERE name = N'IX_mensajes_estado' AND object_id = OBJECT_ID(N'dbo.mensajes')
)
BEGIN
    CREATE INDEX IX_mensajes_estado ON dbo.mensajes (estado);
END;
GO

PRINT N'Base de datos El Jardin y sus tablas estan listas.';
GO
