/*
  EL JARDIN - Crear el login de aplicacion en Microsoft SQL Server.
  IMPORTANTE:
  1) Reemplaza CAMBIA_ESTA_CLAVE_2026! por una clave nueva y privada.
  2) Registra esa misma clave en el archivo .env (variable DB_PASS).
     El archivo .env no se versiona.
  3) Ejecutalo conectado a tu instancia con una cuenta administradora
     (por ejemplo desde SSMS o con sqlcmd).
  4) La entrega en Docker crea este login automaticamente
     (ver docker/db-init.sh), no necesitas ejecutarlo a mano.
*/

USE [master];
GO

IF SUSER_ID(N'eljardin_app') IS NULL
BEGIN
    CREATE LOGIN [eljardin_app]
    WITH PASSWORD = N'CAMBIA_ESTA_CLAVE_2026!',
         CHECK_POLICY = ON,
         CHECK_EXPIRATION = OFF;
END
ELSE
BEGIN
    ALTER LOGIN [eljardin_app]
    WITH PASSWORD = N'CAMBIA_ESTA_CLAVE_2026!',
         CHECK_POLICY = ON,
         CHECK_EXPIRATION = OFF;
END;
GO

ALTER LOGIN [eljardin_app] ENABLE;
ALTER LOGIN [eljardin_app] WITH DEFAULT_DATABASE = [el_jardin_restaurante];
GO

USE [el_jardin_restaurante];
GO

IF USER_ID(N'eljardin_app') IS NULL
BEGIN
    CREATE USER [eljardin_app] FOR LOGIN [eljardin_app];
END
ELSE
BEGIN
    ALTER USER [eljardin_app] WITH LOGIN = [eljardin_app];
END;
GO

IF NOT EXISTS (
    SELECT 1
    FROM sys.database_role_members AS drm
    INNER JOIN sys.database_principals AS rolep
        ON rolep.principal_id = drm.role_principal_id
    INNER JOIN sys.database_principals AS memberp
        ON memberp.principal_id = drm.member_principal_id
    WHERE rolep.name = N'db_datareader'
      AND memberp.name = N'eljardin_app'
)
BEGIN
    ALTER ROLE [db_datareader] ADD MEMBER [eljardin_app];
END;
GO

IF NOT EXISTS (
    SELECT 1
    FROM sys.database_role_members AS drm
    INNER JOIN sys.database_principals AS rolep
        ON rolep.principal_id = drm.role_principal_id
    INNER JOIN sys.database_principals AS memberp
        ON memberp.principal_id = drm.member_principal_id
    WHERE rolep.name = N'db_datawriter'
      AND memberp.name = N'eljardin_app'
)
BEGIN
    ALTER ROLE [db_datawriter] ADD MEMBER [eljardin_app];
END;
GO

PRINT N'Login y usuario eljardin_app configurados correctamente.';
SELECT
    SUSER_SNAME() AS sesion_actual,
    dp.name AS usuario_base_datos,
    DB_NAME() AS base_datos
FROM sys.database_principals AS dp
WHERE dp.name = N'eljardin_app';
GO
