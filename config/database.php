<?php
/**
 * Conexion PDO_SQLSRV para El Jardin.
 *
 * Las credenciales se leen de variables de entorno (.env en local o
 * variables del contenedor en Docker). Ver .env.example.
 *
 * IMPORTANTE: DB_PASS debe coincidir con la clave del login
 * eljardin_app creado con crear_usuario_sqlserver.sql.
 */

require_once __DIR__ . '/env.php';

define('DB_SERVER', (string) env('DB_SERVER', 'localhost'));
define('DB_NAME', (string) env('DB_NAME', 'el_jardin_restaurante'));
define('DB_AUTH_MODE', (string) env('DB_AUTH_MODE', 'sql'));
define('DB_USER', (string) env('DB_USER', 'eljardin_app'));
define('DB_PASS', (string) env('DB_PASS', ''));

// Ajustes de conexion. En produccion, usa un certificado valido.
define('DB_ENCRYPT', env_bool('DB_ENCRYPT', true));
define('DB_TRUST_SERVER_CERTIFICATE', env_bool('DB_TRUST_SERVER_CERTIFICATE', true));
define('DB_LOGIN_TIMEOUT', (int) env('DB_LOGIN_TIMEOUT', '10'));

function sqlsrv_escape_credential(string $value): string
{
    return '{' . str_replace('}', '}}', $value) . '}';
}

function db(): PDO
{
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    if (!extension_loaded('pdo_sqlsrv') || !in_array('sqlsrv', PDO::getAvailableDrivers(), true)) {
        throw new RuntimeException(
            'PDO_SQLSRV no esta cargado. Revisa php.ini de Apache y reinicia Apache.'
        );
    }

    $mode = strtolower(DB_AUTH_MODE);
    if (!in_array($mode, ['windows', 'sql'], true)) {
        throw new RuntimeException('DB_AUTH_MODE debe ser windows o sql.');
    }

    $dsnDatabase = sqlsrv_escape_credential(DB_NAME);
    $dsn = 'sqlsrv:Server=' . DB_SERVER
        . ';Database=' . $dsnDatabase
        . ';Encrypt=' . (DB_ENCRYPT ? 'true' : 'false')
        . ';TrustServerCertificate=' . (DB_TRUST_SERVER_CERTIFICATE ? 'true' : 'false')
        . ';LoginTimeout=' . (int) DB_LOGIN_TIMEOUT;

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ];

    if (defined('PDO::SQLSRV_ATTR_ENCODING')) {
        $options[PDO::SQLSRV_ATTR_ENCODING] = PDO::SQLSRV_ENCODING_UTF8;
    }

    if (defined('PDO::SQLSRV_ATTR_FETCHES_DATETIME_TYPE')) {
        $options[PDO::SQLSRV_ATTR_FETCHES_DATETIME_TYPE] = false;
    }

    if ($mode === 'sql') {
        if (DB_USER === '' || DB_PASS === '' || str_starts_with(DB_PASS, 'REEMPLAZA_')) {
            throw new RuntimeException(
                'Falta configurar DB_PASS en el archivo .env con la misma clave privada usada en crear_usuario_sqlserver.sql.'
            );
        }

        $dsn .= ';Authentication=SqlPassword';
        $pdo = new PDO(
            $dsn,
            sqlsrv_escape_credential(DB_USER),
            sqlsrv_escape_credential(DB_PASS),
            $options
        );
    } else {
        $pdo = new PDO($dsn, null, null, $options);
    }

    return $pdo;
}
