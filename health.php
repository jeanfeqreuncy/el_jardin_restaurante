<?php
/**
 * Endpoint de verificacion post-despliegue.
 * Responde JSON con el estado de la aplicacion y de la base de datos.
 *   200 -> aplicacion y base de datos operativas
 *   503 -> la aplicacion responde pero la base de datos falla
 * No expone credenciales ni rutas internas.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$health = [
    'servicio' => 'el-jardin-restaurante',
    'entorno' => getenv('APP_ENV') ?: 'development',
    'version' => getenv('APP_VERSION') ?: '1.0.0',
    'fecha' => date(DATE_ATOM),
    'php' => PHP_VERSION,
    'base_datos' => 'error',
];

$status = 503;

try {
    require_once __DIR__ . '/config/database.php';

    $pdo = db();
    $pdo->query('SELECT 1')->fetchColumn();

    $check = $pdo->query("SELECT DB_NAME() AS base, COUNT(*) AS tablas FROM sys.tables WHERE schema_id = SCHEMA_ID('dbo')");
    $row = $check ? $check->fetch() : null;

    $health['base_datos'] = 'ok';
    $health['base_datos_nombre'] = $row['base'] ?? null;
    $health['tablas'] = isset($row['tablas']) ? (int) $row['tablas'] : null;
    $status = 200;
} catch (Throwable $error) {
    error_log('Healthcheck El Jardin: ' . $error->getMessage());
    $health['detalle'] = 'No se pudo conectar a la base de datos. Revisa .env y el estado del contenedor db.';
}

http_response_code($status);
echo json_encode($health, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), PHP_EOL;
