<?php
require __DIR__ . '/config/database.php';
require __DIR__ . '/config/auth.php';
require __DIR__ . '/config/mail.php';

$pageTitle = 'Reserva tu mesa | El Jardín';
$activePage = 'reservas';
$error = '';
$success = false;
$emailSent = false;
$codigo = '';
$today = date('Y-m-d');

$values = [
    'nombre' => trim($_POST['nombre'] ?? ''),
    'telefono' => trim($_POST['telefono'] ?? ''),
    'correo' => trim($_POST['correo'] ?? ''),
    'fecha' => trim($_POST['fecha'] ?? $_GET['fecha'] ?? ''),
    'hora' => trim($_POST['hora'] ?? $_GET['hora'] ?? ''),
    'personas' => (int) ($_POST['personas'] ?? $_GET['personas'] ?? 2),
    'observaciones' => trim($_POST['observaciones'] ?? ''),
];
$mailLanguage = $_POST['idioma'] ?? 'es';
if (!in_array($mailLanguage, ['es', 'en', 'pt', 'fr'], true)) {
    $mailLanguage = 'es';
}

$dateObject = DateTime::createFromFormat('!Y-m-d', $values['fecha']);
$validDate = $dateObject && $dateObject->format('Y-m-d') === $values['fecha'];
$validTime = preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d$/', $values['hora']) === 1;

function reservation_email_html(string $heading, string $intro, array $rows, string $note): string
{
    $safeHeading = htmlspecialchars($heading, ENT_QUOTES, 'UTF-8');
    $safeIntro = htmlspecialchars($intro, ENT_QUOTES, 'UTF-8');
    $safeNote = htmlspecialchars($note, ENT_QUOTES, 'UTF-8');
    $tableRows = '';
    foreach ($rows as $label => $value) {
        $tableRows .= '<tr><td style="padding:9px 12px;border-bottom:1px solid #e8ece6;color:#66736a;width:38%">' . htmlspecialchars((string) $label, ENT_QUOTES, 'UTF-8') . '</td><td style="padding:9px 12px;border-bottom:1px solid #e8ece6;color:#26392d;font-weight:600">' . nl2br(htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8')) . '</td></tr>';
    }
    return '<!doctype html><html><body style="margin:0;background:#f5f5ef;font-family:Arial,sans-serif;color:#26392d"><div style="max-width:620px;margin:24px auto;background:#fff;border-radius:14px;overflow:hidden"><div style="padding:24px 28px;background:#173d2d;color:#fff"><div style="font-size:12px;letter-spacing:2px;color:#d8c4a6">EL JARDÍN · CUSCO</div><h1 style="margin:10px 0 0;font-size:24px">' . $safeHeading . '</h1></div><div style="padding:26px 28px"><p style="line-height:1.7">' . $safeIntro . '</p><table style="width:100%;border-collapse:collapse;margin:18px 0">' . $tableRows . '</table><p style="padding:14px 16px;background:#f5f5ef;border-radius:8px;line-height:1.6;font-size:13px">' . $safeNote . '</p><p style="margin-top:24px;font-size:13px;color:#68736a">Plaza de Armas, Cusco · +51 953 727 595<br>reservas@eljardinrestaurantcusco.com</p></div></div></body></html>';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();

    if ($values['nombre'] === '' || $values['correo'] === '' || $values['fecha'] === '' || $values['hora'] === '') {
        $error = 'Completa tu nombre, correo electrónico, fecha, hora y número de personas.';
    } elseif (!filter_var($values['correo'], FILTER_VALIDATE_EMAIL)) {
        $error = 'Ingresa un correo electrónico válido.';
    } elseif (!$validDate) {
        $error = 'Ingresa una fecha válida.';
    } elseif ($values['fecha'] < $today) {
        $error = 'La fecha de reserva no puede ser anterior a hoy.';
    } elseif (!$validTime || $values['hora'] < '07:00' || $values['hora'] > '23:00') {
        $error = 'Selecciona una hora entre las 7:00 a. m. y las 11:00 p. m.';
    } elseif ($values['telefono'] !== '' && !preg_match('/^[0-9+() .-]{6,30}$/', $values['telefono'])) {
        $error = 'Ingresa un número de teléfono válido o deja el campo vacío.';
    } elseif ($values['personas'] < 1 || $values['personas'] > 20) {
        $error = 'La reserva debe ser para un mínimo de 1 y un máximo de 20 personas.';
    } else {
        try {
            $codigo = 'EJ-' . date('ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));
            $stmt = db()->prepare('INSERT INTO dbo.reservas (codigo, nombre, telefono, correo, idioma, fecha, hora, personas, observaciones) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->execute([
                $codigo,
                $values['nombre'],
                $values['telefono'] !== '' ? $values['telefono'] : null,
                $values['correo'],
                $mailLanguage,
                $values['fecha'],
                $values['hora'],
                $values['personas'],
                $values['observaciones'] !== '' ? $values['observaciones'] : null,
            ]);

            $dateFormatted = date('d/m/Y', strtotime($values['fecha']));
            $timeFormatted = substr($values['hora'], 0, 5);
            $details = [
                'Código de solicitud' => $codigo,
                'Nombre' => $values['nombre'],
                'Correo electrónico' => $values['correo'],
                'Teléfono' => $values['telefono'] !== '' ? $values['telefono'] : 'No proporcionado',
                'Fecha' => $dateFormatted,
                'Hora' => $timeFormatted,
                'Personas' => (string) $values['personas'],
                'Comentarios' => $values['observaciones'] !== '' ? $values['observaciones'] : 'Sin comentarios',
            ];

            $adminText = "Nueva solicitud de reserva en El Jardín\n\n";
            foreach ($details as $label => $value) {
                $adminText .= $label . ': ' . $value . "\n";
            }
            $adminHtml = reservation_email_html('Nueva solicitud de reserva', 'Se ha registrado una nueva solicitud desde la página web.', $details, 'Ingresa al panel administrativo para revisar la solicitud y confirmar la disponibilidad.');
            $adminSent = send_restaurant_email(MAIL_TO_EMAIL, 'Nueva solicitud de reserva ' . $codigo . ' - El Jardín', $adminHtml, $adminText, $values['correo']);

            $customerCopy = [
                'es' => ['Recibimos tu solicitud de reserva', 'Hola ' . $values['nombre'] . ', hemos recibido tu solicitud. Esta todavía no es una reserva confirmada; nuestro equipo revisará la disponibilidad y te responderá a este correo.', 'Gracias por considerar El Jardín. Conserva este código para cualquier consulta.'],
                'en' => ['We received your reservation request', 'Hello ' . $values['nombre'] . ', we have received your request. This is not a confirmed reservation yet; our team will check availability and reply to this email.', 'Thank you for considering El Jardín. Keep this reference code for any questions.'],
                'pt' => ['Recebemos sua solicitação de reserva', 'Olá ' . $values['nombre'] . ', recebemos sua solicitação. Esta ainda não é uma reserva confirmada; nossa equipe verificará a disponibilidade e responderá a este e-mail.', 'Obrigado por escolher o El Jardín. Guarde este código para qualquer consulta.'],
                'fr' => ['Nous avons reçu votre demande de réservation', 'Bonjour ' . $values['nombre'] . ', nous avons bien reçu votre demande. Il ne s’agit pas encore d’une réservation confirmée ; notre équipe vérifiera les disponibilités et vous répondra par e-mail.', 'Merci d’avoir choisi El Jardín. Conservez ce code pour toute question.'],
            ];
            [$customerHeading, $customerIntro, $customerNote] = $customerCopy[$mailLanguage];
            $customerRows = [
                'Request code' => $codigo,
                'Date' => $dateFormatted,
                'Time' => $timeFormatted,
                'Guests' => (string) $values['personas'],
            ];
            if ($mailLanguage === 'es') {
                $customerRows = ['Código de solicitud' => $codigo, 'Fecha' => $dateFormatted, 'Hora' => $timeFormatted, 'Personas' => (string) $values['personas']];
            } elseif ($mailLanguage === 'pt') {
                $customerRows = ['Código da solicitação' => $codigo, 'Data' => $dateFormatted, 'Horário' => $timeFormatted, 'Pessoas' => (string) $values['personas']];
            } elseif ($mailLanguage === 'fr') {
                $customerRows = ['Code de demande' => $codigo, 'Date' => $dateFormatted, 'Heure' => $timeFormatted, 'Personnes' => (string) $values['personas']];
            }
            $customerHtml = reservation_email_html($customerHeading, $customerIntro, $customerRows, $customerNote);
            $customerText = $customerHeading . "\n\n" . $customerIntro . "\n\nCódigo: " . $codigo . "\nFecha: " . $dateFormatted . "\nHora: " . $timeFormatted . "\nPersonas: " . $values['personas'] . "\n\n" . $customerNote;
            $emailSent = send_restaurant_email($values['correo'], 'El Jardín - ' . $customerHeading, $customerHtml, $customerText);

            if (!$adminSent) {
                error_log('El Jardín: solicitud ' . $codigo . ' guardada en la base de datos, pero no se pudo enviar el aviso al restaurante.');
            }
            $success = true;
            $values = ['nombre' => '', 'telefono' => '', 'correo' => '', 'fecha' => '', 'hora' => '', 'personas' => 2, 'observaciones' => ''];
        } catch (Throwable $exception) {
            error_log('El Jardín reserva: ' . $exception->getMessage());
            $error = 'No se pudo registrar la solicitud. Inténtalo nuevamente o escríbenos directamente a reservas@eljardinrestaurantcusco.com.';
        }
    }
}

require __DIR__ . '/includes/header.php';
?>
<section class="page-hero page-hero--reservation">
    <div class="container page-hero__content">
        <p class="eyebrow eyebrow--light">UN LUGAR PARA COMPARTIR</p>
        <h1>Reserva tu <em>mesa.</em></h1>
        <p>Completa tus datos y solicita el horario que prefieras.</p>
    </div>
</section>
<section class="section reservation-section">
    <div class="container reservation-layout">
        <div class="reservation-aside">
            <p class="eyebrow">TE ESTAMOS ESPERANDO</p>
            <h2>Un buen momento<br>comienza con <em>una mesa.</em></h2>
            <p>Cuéntanos cuándo deseas visitarnos y cuántas personas te acompañarán. Nuestro equipo revisará la disponibilidad y te responderá por correo electrónico.</p>
            <div class="reservation-detail"><i class="fa-regular fa-clock"></i><div><strong>Horario de atención</strong><span>Lunes a domingo, 7:00 a. m. - 11:00 p. m.</span></div></div>
            <div class="reservation-detail"><i class="fa-solid fa-phone"></i><div><strong>¿Prefieres llamarnos?</strong><a href="tel:+51953727595">+51 953 727 595</a></div></div>
            <div class="reservation-detail"><i class="fa-solid fa-location-dot"></i><div><strong>¿Dónde estamos?</strong><span>Plaza de Armas, Cusco</span></div></div>
            <p class="form-disclaimer">Si no utilizas WhatsApp, no hay problema: te responderemos por correo electrónico.</p>
        </div>
        <div class="form-card">
            <div class="form-card__heading">
                <span class="mini-label">SOLICITUD DE RESERVA</span>
                <h2>Datos de tu visita</h2>
                <p>Los campos marcados con * son obligatorios.</p>
            </div>
            <?php if ($success): ?>
                <div class="alert alert--success">
                    <i class="fa-solid fa-circle-check"></i>
                    <div>
                        <strong>Solicitud recibida</strong>
                        <p>Tu solicitud fue registrada correctamente. Código de solicitud: <strong><?= e($codigo) ?></strong></p>
                        <?php if ($emailSent): ?>
                            <p>Enviamos una copia de tu solicitud a tu correo. La reserva queda pendiente hasta que el restaurante confirme la disponibilidad.</p>
                        <?php else: ?>
                            <p>Tu solicitud quedó guardada, pero no pudimos enviar el correo automático. El restaurante podrá revisar tu solicitud y responderte.</p>
                        <?php endif; ?>
                    </div>
                </div>
            <?php endif; ?>
            <?php if ($error): ?><div class="alert alert--error"><i class="fa-solid fa-triangle-exclamation"></i><?= e($error) ?></div><?php endif; ?>
            <form method="post" action="reservas.php" class="form-grid" id="reservationForm">
                <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
                <input type="hidden" name="idioma" id="formLanguage" value="es">
                <label class="field field--full"><span>Nombre y apellido *</span><input type="text" name="nombre" value="<?= e($values['nombre']) ?>" maxlength="150" autocomplete="name" required placeholder="¿Cómo podemos llamarte?"></label>
                <label class="field"><span>Correo electrónico *</span><input type="email" name="correo" value="<?= e($values['correo']) ?>" maxlength="150" autocomplete="email" required placeholder="nombre@correo.com"></label>
                <label class="field"><span>Teléfono (opcional)</span><input type="tel" name="telefono" value="<?= e($values['telefono']) ?>" maxlength="30" autocomplete="tel" placeholder="Tu número de contacto"></label>
                <p class="field field--full form-disclaimer">Tu correo será el medio principal para enviarte la respuesta y la confirmación de tu reserva.</p>
                <label class="field"><span>Fecha *</span><input type="date" name="fecha" value="<?= e($values['fecha']) ?>" min="<?= e($today) ?>" required></label>
                <label class="field"><span>Hora *</span><input type="time" name="hora" value="<?= e($values['hora']) ?>" min="07:00" max="23:00" required></label>
                <label class="field field--full"><span>Número de personas *</span><select name="personas" required><?php for ($i = 1; $i <= 20; $i++): ?><option value="<?= $i ?>" <?= $values['personas'] === $i ? 'selected' : '' ?>><?= $i ?> <?= $i === 1 ? 'persona' : 'personas' ?></option><?php endfor; ?></select></label>
                <label class="field field--full"><span>Comentarios o solicitudes especiales</span><textarea name="observaciones" rows="4" maxlength="1200" placeholder="Cuéntanos si tienes alguna solicitud especial..."><?= e($values['observaciones']) ?></textarea></label>
                <div class="field field--full"><button class="btn btn--dark btn--wide" type="submit">Enviar solicitud <i class="fa-solid fa-envelope"></i></button><small class="form-disclaimer">El envío de esta solicitud no confirma automáticamente la reserva. Espera la confirmación del restaurante.</small></div>
            </form>
        </div>
    </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
