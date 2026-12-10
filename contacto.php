<?php
require __DIR__ . '/config/database.php';
require __DIR__ . '/config/auth.php';
require __DIR__ . '/config/mail.php';

$pageTitle = 'Contacto | El Jardín';
$activePage = 'contacto';
$error = '';
$success = false;
$emailSent = false;
$mailLanguage = $_POST['idioma'] ?? 'es';
if (!in_array($mailLanguage, ['es', 'en', 'pt', 'fr'], true)) {
    $mailLanguage = 'es';
}
$values = [
    'nombre' => trim($_POST['nombre'] ?? ''),
    'correo' => trim($_POST['correo'] ?? ''),
    'telefono' => trim($_POST['telefono'] ?? ''),
    'mensaje' => trim($_POST['mensaje'] ?? ''),
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    if ($values['nombre'] === '' || $values['correo'] === '' || $values['mensaje'] === '') {
        $error = 'Completa tu nombre, correo y mensaje.';
    } elseif (!filter_var($values['correo'], FILTER_VALIDATE_EMAIL)) {
        $error = 'Ingresa un correo electrónico válido.';
    } else {
        try {
            $stmt = db()->prepare('INSERT INTO dbo.mensajes (nombre, correo, telefono, mensaje) VALUES (?, ?, ?, ?)');
            $stmt->execute([$values['nombre'], $values['correo'], $values['telefono'] !== '' ? $values['telefono'] : null, $values['mensaje']]);

            $safeName = htmlspecialchars($values['nombre'], ENT_QUOTES, 'UTF-8');
            $safeEmail = htmlspecialchars($values['correo'], ENT_QUOTES, 'UTF-8');
            $safePhone = htmlspecialchars($values['telefono'] !== '' ? $values['telefono'] : 'No proporcionado', ENT_QUOTES, 'UTF-8');
            $safeMessage = nl2br(htmlspecialchars($values['mensaje'], ENT_QUOTES, 'UTF-8'));
            $html = '<div style="font-family:Arial,sans-serif;max-width:620px;margin:20px auto;padding:24px;color:#26392d"><h2>Nuevo mensaje desde la web de El Jardín</h2><p><strong>Nombre:</strong> ' . $safeName . '</p><p><strong>Correo:</strong> ' . $safeEmail . '</p><p><strong>Teléfono:</strong> ' . $safePhone . '</p><p><strong>Mensaje:</strong><br>' . $safeMessage . '</p></div>';
            $text = "Nuevo mensaje desde la web de El Jardín\nNombre: {$values['nombre']}\nCorreo: {$values['correo']}\nTeléfono: {$values['telefono']}\n\nMensaje:\n{$values['mensaje']}";
            $adminSent = send_restaurant_email(MAIL_TO_EMAIL, 'Nuevo mensaje web - El Jardín', $html, $text, $values['correo']);

            $acknowledgements = [
                'es' => ['Gracias por escribir a El Jardín', 'Hola ' . $values['nombre'] . ', recibimos tu mensaje y nuestro equipo te responderá a este correo lo antes posible.'],
                'en' => ['Thank you for contacting El Jardín', 'Hello ' . $values['nombre'] . ', we have received your message and our team will reply to this email as soon as possible.'],
                'pt' => ['Obrigado por escrever ao El Jardín', 'Olá ' . $values['nombre'] . ', recebemos sua mensagem e nossa equipe responderá a este e-mail o mais breve possível.'],
                'fr' => ['Merci d’avoir écrit à El Jardín', 'Bonjour ' . $values['nombre'] . ', nous avons reçu votre message et notre équipe répondra à cet e-mail dès que possible.'],
            ];
            [$ackHeading, $ackText] = $acknowledgements[$mailLanguage];
            $safeAckHeading = htmlspecialchars($ackHeading, ENT_QUOTES, 'UTF-8');
            $safeAckText = htmlspecialchars($ackText, ENT_QUOTES, 'UTF-8');
            $customerHtml = '<div style="font-family:Arial,sans-serif;max-width:620px;margin:20px auto;padding:24px;color:#26392d"><h2>' . $safeAckHeading . '</h2><p>' . $safeAckText . '</p><p>El Jardín · Plaza de Armas, Cusco</p></div>';
            $customerText = $ackHeading . "\n\n" . $ackText . "\n\nEl Jardín - Cusco";
            $emailSent = send_restaurant_email($values['correo'], $ackHeading, $customerHtml, $customerText);
            if (!$adminSent) {
                error_log('El Jardín: mensaje de contacto guardado, pero no se pudo enviar aviso al restaurante.');
            }
            $success = true;
            $values = ['nombre' => '', 'correo' => '', 'telefono' => '', 'mensaje' => ''];
        } catch (Throwable $exception) {
            error_log('El Jardín contacto: ' . $exception->getMessage());
            $error = 'No se pudo guardar tu mensaje. Inténtalo nuevamente o escríbenos directamente a reservas@eljardinrestaurantcusco.com.';
        }
    }
}

require __DIR__ . '/includes/header.php';
?>
<section class="page-hero page-hero--contact"><div class="container page-hero__content"><p class="eyebrow eyebrow--light">ESTAMOS PARA TI</p><h1>Hablemos de <em>sabores.</em></h1><p>Consultas, comentarios o simplemente un saludo. Nos encantará leerte.</p></div></section>
<section class="section contact-section">
    <div class="container contact-grid">
        <div class="contact-copy">
            <p class="eyebrow">ENCUÉNTRANOS</p><h2>Un rincón verde<br>en el corazón de <em>Cusco.</em></h2>
            <p>Visítanos en la Plaza de Armas y disfruta una experiencia gastronómica saludable, con opciones vegetarianas y veganas, jugos naturales y café de especialidad.</p>
            <div class="contact-line"><span><i class="fa-solid fa-location-dot"></i></span><div><strong>Ubicación</strong><p>Plaza de Armas, Cusco, Perú</p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=El+Jardin+Restaurant+Cusco" target="_blank" rel="noopener">Ver en Google Maps <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div></div>
            <div class="contact-line"><span><i class="fa-solid fa-phone"></i></span><div><strong>Teléfono</strong><p><a href="tel:+51953727595">+51 953 727 595</a></p></div></div>
            <div class="contact-line"><span><i class="fa-regular fa-envelope"></i></span><div><strong>Correo</strong><p><a href="mailto:reservas@eljardinrestaurantcusco.com">reservas@eljardinrestaurantcusco.com</a></p></div></div>
            <div class="contact-line"><span><i class="fa-regular fa-clock"></i></span><div><strong>Horario</strong><p>Lunes a domingo, 7:00 a. m. - 11:00 p. m.</p></div></div>
        </div>
        <div class="form-card contact-form-card">
            <div class="form-card__heading"><span class="mini-label">ESCRÍBENOS</span><h2>Déjanos un mensaje</h2><p>Completa el formulario y te responderemos por correo electrónico.</p></div>
            <?php if ($success): ?><div class="alert alert--success"><i class="fa-solid fa-circle-check"></i><div><strong>Mensaje recibido</strong><p>Gracias por escribirnos. Hemos registrado tu mensaje.</p><?php if ($emailSent): ?><p>Enviamos una copia de recepción a tu correo electrónico.</p><?php else: ?><p>No pudimos enviar el correo automático, pero tu mensaje quedó guardado para que el restaurante lo revise.</p><?php endif; ?></div></div><?php endif; ?>
            <?php if ($error): ?><div class="alert alert--error"><i class="fa-solid fa-triangle-exclamation"></i><?= e($error) ?></div><?php endif; ?>
            <form method="post" action="contacto.php" class="form-grid" id="contactForm">
                <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
                <input type="hidden" name="idioma" id="formLanguage" value="es">
                <label class="field field--full"><span>Nombre *</span><input name="nombre" value="<?= e($values['nombre']) ?>" required maxlength="150" autocomplete="name" placeholder="Tu nombre"></label>
                <label class="field field--full"><span>Correo electrónico *</span><input type="email" name="correo" value="<?= e($values['correo']) ?>" required maxlength="150" autocomplete="email" placeholder="nombre@correo.com"></label>
                <label class="field field--full"><span>Teléfono (opcional)</span><input type="tel" name="telefono" value="<?= e($values['telefono']) ?>" maxlength="30" autocomplete="tel" placeholder="Tu número de contacto"></label>
                <label class="field field--full"><span>Tu mensaje *</span><textarea name="mensaje" rows="5" required maxlength="2000" placeholder="¿En qué podemos ayudarte?"><?= e($values['mensaje']) ?></textarea></label>
                <div class="field field--full"><button class="btn btn--dark btn--wide" type="submit">Enviar mensaje <i class="fa-solid fa-envelope"></i></button></div>
            </form>
            <p class="form-disclaimer">También puedes escribirnos directamente a reservas@eljardinrestaurantcusco.com.</p>
        </div>
    </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
