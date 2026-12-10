<?php
/**
 * Carga de variables de entorno para El Jardin.
 *
 * Orden de prioridad:
 *   1. Variables reales del sistema / contenedor (Docker, CI, hosting).
 *   2. Archivo .env en la raiz del proyecto (solo desarrollo local).
 *
 * El archivo .env NUNCA se versiona: contiene credenciales.
 * Usa .env.example como plantilla.
 */

function env(string $key, ?string $default = null): ?string
{
    static $loaded = false;

    if (!$loaded) {
        $loaded = true;
        $file = dirname(__DIR__) . '/.env';

        if (is_readable($file)) {
            $lines = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [];
            foreach ($lines as $line) {
                $line = trim($line);
                if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) {
                    continue;
                }

                [$name, $value] = explode('=', $line, 2);
                $name = trim($name);
                if ($name === '' || getenv($name) !== false) {
                    continue;
                }

                $value = trim($value);
                $length = strlen($value);
                if ($length > 1) {
                    $first = $value[0];
                    $last = $value[$length - 1];
                    if (($first === '"' && $last === '"') || ($first === "'" && $last === "'")) {
                        $value = substr($value, 1, -1);
                    }
                }

                putenv($name . '=' . $value);
                $_ENV[$name] = $value;
            }
        }
    }

    $value = getenv($key);

    return ($value === false || $value === '') ? $default : $value;
}

function env_bool(string $key, bool $default = false): bool
{
    $value = env($key);
    if ($value === null) {
        return $default;
    }

    return filter_var($value, FILTER_VALIDATE_BOOLEAN);
}
