<?php
/**
 * Configuración de correo saliente.
 * Los datos SMTP se leen de variables de entorno (.env). Ver .env.example.
 * No publiques ni compartas el archivo .env con la contraseña real.
 */

require_once __DIR__ . '/env.php';

define('MAIL_HOST', (string) env('MAIL_HOST', ''));          // Ejemplo: smtp.tudominio.com
define('MAIL_PORT', (int) env('MAIL_PORT', '587'));          // 587 STARTTLS; 465 SSL
define('MAIL_ENCRYPTION', (string) env('MAIL_ENCRYPTION', 'tls')); // 'tls', 'ssl' o ''
define('MAIL_USERNAME', (string) env('MAIL_USERNAME', ''));
define('MAIL_PASSWORD', (string) env('MAIL_PASSWORD', ''));
define('MAIL_FROM_EMAIL', (string) env('MAIL_FROM_EMAIL', 'reservas@eljardinrestaurantcusco.com'));
define('MAIL_FROM_NAME', (string) env('MAIL_FROM_NAME', 'El Jardín - Restaurante'));
define('MAIL_TO_EMAIL', (string) env('MAIL_TO_EMAIL', 'reservas@eljardinrestaurantcusco.com'));
define('MAIL_TO_NAME', (string) env('MAIL_TO_NAME', 'Reservas El Jardín'));
define('MAIL_USE_PHP_MAIL', env_bool('MAIL_USE_PHP_MAIL', false));

function mail_smtp_read($socket): string
{
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (strlen($line) < 4 || $line[3] !== '-') {
            break;
        }
    }
    return $response;
}

function mail_smtp_expect($socket, array $expectedCodes): string
{
    $response = mail_smtp_read($socket);
    $code = (int) substr($response, 0, 3);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException('Respuesta SMTP inesperada: ' . trim($response));
    }
    return $response;
}

function mail_smtp_command($socket, string $command, array $expectedCodes): string
{
    if (fwrite($socket, $command . "\r\n") === false) {
        throw new RuntimeException('No se pudo enviar un comando SMTP.');
    }
    return mail_smtp_expect($socket, $expectedCodes);
}

function mail_smtp_send(string $to, string $subject, string $html, string $text, ?string $replyTo = null): bool
{
    $host = MAIL_HOST;
    $port = (int) MAIL_PORT;
    $encryption = strtolower(MAIL_ENCRYPTION);
    $transport = $encryption === 'ssl' ? 'ssl://' : '';
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'peer_name' => $host,
            'SNI_enabled' => true,
        ],
    ]);
    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client($transport . $host . ':' . $port, $errno, $errstr, 25, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        error_log('El Jardín SMTP: no se pudo conectar: ' . $errstr . ' (' . $errno . ')');
        return false;
    }

    stream_set_timeout($socket, 25);
    try {
        mail_smtp_expect($socket, [220]);
        $serverName = preg_replace('/[^A-Za-z0-9.-]/', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
        mail_smtp_command($socket, 'EHLO ' . $serverName, [250]);

        if ($encryption === 'tls') {
            mail_smtp_command($socket, 'STARTTLS', [220]);
            $crypto = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
            if ($crypto !== true) {
                throw new RuntimeException('No se pudo establecer el canal TLS.');
            }
            mail_smtp_command($socket, 'EHLO ' . $serverName, [250]);
        }

        mail_smtp_command($socket, 'AUTH LOGIN', [334]);
        mail_smtp_command($socket, base64_encode(MAIL_USERNAME), [334]);
        mail_smtp_command($socket, base64_encode(MAIL_PASSWORD), [235]);
        mail_smtp_command($socket, 'MAIL FROM:<' . MAIL_FROM_EMAIL . '>', [250]);
        mail_smtp_command($socket, 'RCPT TO:<' . $to . '>', [250, 251]);
        mail_smtp_command($socket, 'DATA', [354]);

        $boundary = 'eljardin_' . bin2hex(random_bytes(12));
        $fromName = '=?UTF-8?B?' . base64_encode(MAIL_FROM_NAME) . '?=';
        $subjectEncoded = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $headers = [];
        $headers[] = 'Date: ' . date(DATE_RFC2822);
        $headers[] = 'From: ' . $fromName . ' <' . MAIL_FROM_EMAIL . '>';
        $headers[] = 'To: <' . $to . '>';
        $headers[] = 'Subject: ' . $subjectEncoded;
        $headers[] = 'MIME-Version: 1.0';
        $headers[] = 'Content-Type: multipart/alternative; boundary="' . $boundary . '"';
        if ($replyTo && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
            $headers[] = 'Reply-To: ' . $replyTo;
        }

        $body = '--' . $boundary . "\r\n";
        $body .= "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
        $body .= chunk_split(base64_encode($text));
        $body .= '--' . $boundary . "\r\n";
        $body .= "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
        $body .= chunk_split(base64_encode($html));
        $body .= '--' . $boundary . "--\r\n";

        $message = implode("\r\n", $headers) . "\r\n\r\n" . $body;
        $message = preg_replace("/(?<!\r)\n/", "\r\n", $message);
        $message = preg_replace('/^\./m', '..', $message);
        if (fwrite($socket, $message . "\r\n.\r\n") === false) {
            throw new RuntimeException('No se pudo transmitir el contenido del correo.');
        }
        mail_smtp_expect($socket, [250]);
        mail_smtp_command($socket, 'QUIT', [221]);
        fclose($socket);
        return true;
    } catch (Throwable $error) {
        error_log('El Jardín SMTP: ' . $error->getMessage());
        @fwrite($socket, "QUIT\r\n");
        fclose($socket);
        return false;
    }
}

function send_restaurant_email(string $to, string $subject, string $html, string $text = '', ?string $replyTo = null): bool
{
    if (!filter_var($to, FILTER_VALIDATE_EMAIL) || !filter_var(MAIL_FROM_EMAIL, FILTER_VALIDATE_EMAIL)) {
        return false;
    }
    if (trim(MAIL_HOST) !== '' && trim(MAIL_USERNAME) !== '' && trim(MAIL_PASSWORD) !== '') {
        return mail_smtp_send($to, $subject, $html, $text !== '' ? $text : trim(strip_tags($html)), $replyTo);
    }
    if (MAIL_USE_PHP_MAIL && function_exists('mail')) {
        $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $fromName = '=?UTF-8?B?' . base64_encode(MAIL_FROM_NAME) . '?=';
        $headers = "MIME-Version: 1.0\r\n";
        $headers .= 'From: ' . $fromName . ' <' . MAIL_FROM_EMAIL . ">\r\n";
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
        if ($replyTo && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
            $headers .= 'Reply-To: ' . $replyTo . "\r\n";
        }
        return @mail($to, $encodedSubject, $html, $headers);
    }
    return false;
}
