<?php
require __DIR__ . '/config/database.php';
require __DIR__ . '/config/auth.php';
require __DIR__ . '/config/mail.php';
require_login();

$pdo = db();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $action = $_POST['accion'] ?? '';
    $id = (int) ($_POST['id'] ?? 0);
    $message = 'La accion no pudo completarse.';

    if ($id > 0 && $action === 'confirmar') {
        $find = $pdo->prepare('SELECT * FROM dbo.reservas WHERE id = ?');
        $find->execute([$id]);
        $reservation = $find->fetch();
        if ($reservation) {
            $stmt = $pdo->prepare("UPDATE dbo.reservas SET estado = N'Confirmada' WHERE id = ?");
            $stmt->execute([$id]);
            $message = 'Reserva confirmada.';
            if (!empty($reservation['correo'])) {
                $date = date('d/m/Y', strtotime($reservation['fecha']));
                $time = substr($reservation['hora'], 0, 5);
                $name = htmlspecialchars($reservation['nombre'], ENT_QUOTES, 'UTF-8');
                $code = htmlspecialchars($reservation['codigo'], ENT_QUOTES, 'UTF-8');
                $lang = in_array($reservation['idioma'] ?? 'es', ['es', 'en', 'pt', 'fr'], true) ? ($reservation['idioma'] ?? 'es') : 'es';
                $confirmedCopy = [
                    'es' => ['Tu reserva está confirmada - El Jardín', '¡Tu reserva está confirmada!', 'Hola ' . $reservation['nombre'] . ', confirmamos tu mesa en El Jardín.', 'Código', 'Fecha', 'Hora', 'Personas', 'Te esperamos en Plaza de Armas, Cusco. ¡Gracias por elegirnos!'],
                    'en' => ['Your reservation is confirmed - El Jardín', 'Your reservation is confirmed!', 'Hello ' . $reservation['nombre'] . ', your table at El Jardín is confirmed.', 'Code', 'Date', 'Time', 'Guests', 'We look forward to welcoming you at Plaza de Armas, Cusco. Thank you for choosing us!'],
                    'pt' => ['Sua reserva está confirmada - El Jardín', 'Sua reserva está confirmada!', 'Olá ' . $reservation['nombre'] . ', confirmamos sua mesa no El Jardín.', 'Código', 'Data', 'Horário', 'Pessoas', 'Esperamos você na Plaza de Armas, Cusco. Obrigado por nos escolher!'],
                    'fr' => ['Votre réservation est confirmée - El Jardín', 'Votre réservation est confirmée !', 'Bonjour ' . $reservation['nombre'] . ', votre table chez El Jardín est confirmée.', 'Code', 'Date', 'Heure', 'Personnes', 'Nous vous attendons sur la Plaza de Armas, à Cusco. Merci de nous avoir choisis !'],
                ];
                [$subject, $heading, $greeting, $codeLabel, $dateLabel, $timeLabel, $guestsLabel, $closing] = $confirmedCopy[$lang];
                $html = '<div style="font-family:Arial,sans-serif;max-width:620px;margin:20px auto;padding:24px;color:#26392d"><h2>' . htmlspecialchars($heading, ENT_QUOTES, 'UTF-8') . '</h2><p>' . htmlspecialchars($greeting, ENT_QUOTES, 'UTF-8') . '</p><p><strong>' . $codeLabel . ':</strong> ' . $code . '<br><strong>' . $dateLabel . ':</strong> ' . $date . '<br><strong>' . $timeLabel . ':</strong> ' . htmlspecialchars($time, ENT_QUOTES, 'UTF-8') . '<br><strong>' . $guestsLabel . ':</strong> ' . (int) $reservation['personas'] . '</p><p>' . htmlspecialchars($closing, ENT_QUOTES, 'UTF-8') . '</p></div>';
                $text = $greeting . "\n{$codeLabel}: {$reservation['codigo']}\n{$dateLabel}: {$date}\n{$timeLabel}: {$time}\n{$guestsLabel}: {$reservation['personas']}\n{$closing}";
                if (send_restaurant_email($reservation['correo'], $subject, $html, $text)) {
                    $message .= ' Se envió la confirmación al correo del cliente.';
                } else {
                    $message .= ' No se pudo enviar el correo de confirmación; revisa la configuración SMTP.';
                }
            }
        }
    } elseif ($id > 0 && $action === 'cancelar') {
        $find = $pdo->prepare('SELECT * FROM dbo.reservas WHERE id = ?');
        $find->execute([$id]);
        $reservation = $find->fetch();
        if ($reservation) {
            $stmt = $pdo->prepare("UPDATE dbo.reservas SET estado = N'Cancelada' WHERE id = ?");
            $stmt->execute([$id]);
            $message = 'Reserva cancelada.';
            if (!empty($reservation['correo'])) {
                $name = htmlspecialchars($reservation['nombre'], ENT_QUOTES, 'UTF-8');
                $lang = in_array($reservation['idioma'] ?? 'es', ['es', 'en', 'pt', 'fr'], true) ? ($reservation['idioma'] ?? 'es') : 'es';
                $cancelCopy = [
                    'es' => ['Actualización de tu solicitud - El Jardín', 'Actualización de tu solicitud', 'Hola ' . $reservation['nombre'] . ', lamentamos informarte que no podremos mantener la reserva solicitada. Para coordinar otra fecha, responde a este correo o llámanos al +51 953 727 595.'],
                    'en' => ['Update on your request - El Jardín', 'Update on your request', 'Hello ' . $reservation['nombre'] . ', unfortunately we cannot keep the requested reservation. To arrange another date, reply to this email or call +51 953 727 595.'],
                    'pt' => ['Atualização da sua solicitação - El Jardín', 'Atualização da sua solicitação', 'Olá ' . $reservation['nombre'] . ', infelizmente não poderemos manter a reserva solicitada. Para combinar outra data, responda a este e-mail ou ligue para +51 953 727 595.'],
                    'fr' => ['Mise à jour de votre demande - El Jardín', 'Mise à jour de votre demande', 'Bonjour ' . $reservation['nombre'] . ', nous ne pourrons malheureusement pas maintenir la réservation demandée. Pour convenir d’une autre date, répondez à cet e-mail ou appelez le +51 953 727 595.'],
                ];
                [$cancelSubject, $cancelHeading, $cancelMessage] = $cancelCopy[$lang];
                $html = '<div style="font-family:Arial,sans-serif;max-width:620px;margin:20px auto;padding:24px;color:#26392d"><h2>' . htmlspecialchars($cancelHeading, ENT_QUOTES, 'UTF-8') . '</h2><p>' . htmlspecialchars($cancelMessage, ENT_QUOTES, 'UTF-8') . '</p><p>El Jardín · Plaza de Armas, Cusco</p></div>';
                $text = $cancelMessage;
                if (!send_restaurant_email($reservation['correo'], $cancelSubject, $html, $text)) {
                    $message .= ' No se pudo enviar el aviso por correo.';
                }
            }
        }
    } elseif ($id > 0 && $action === 'eliminar_reserva') {
        $stmt = $pdo->prepare('DELETE FROM dbo.reservas WHERE id = ?');
        $stmt->execute([$id]);
        $message = 'Reserva eliminada.';
    } elseif ($id > 0 && $action === 'leer_mensaje') {
        $stmt = $pdo->prepare("UPDATE dbo.mensajes SET estado = N'Leido' WHERE id = ?");
        $stmt->execute([$id]);
        $message = 'Mensaje marcado como leido.';
    } elseif ($id > 0 && $action === 'eliminar_mensaje') {
        $stmt = $pdo->prepare('DELETE FROM dbo.mensajes WHERE id = ?');
        $stmt->execute([$id]);
        $message = 'Mensaje eliminado.';
    }

    header('Location: admin.php?msg=' . urlencode($message));
    exit;
}

$stats = $pdo->query("SELECT COUNT(*) AS total, COALESCE(SUM(CASE WHEN estado = N'Pendiente' THEN 1 ELSE 0 END), 0) AS pendientes, COALESCE(SUM(CASE WHEN estado = N'Confirmada' THEN 1 ELSE 0 END), 0) AS confirmadas FROM dbo.reservas")->fetch();
$messageStats = $pdo->query("SELECT COUNT(*) AS total, COALESCE(SUM(CASE WHEN estado = N'Nuevo' THEN 1 ELSE 0 END), 0) AS nuevos FROM dbo.mensajes")->fetch();
$reservas = $pdo->query('SELECT TOP (150) * FROM dbo.reservas ORDER BY fecha DESC, hora DESC, creado_en DESC')->fetchAll();
$mensajes = $pdo->query('SELECT TOP (100) * FROM dbo.mensajes ORDER BY creado_en DESC')->fetchAll();
?>
<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Panel de administracion | El Jardin</title><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"><link rel="stylesheet" href="assets/css/style.css"></head>
<body class="admin-page">
<header class="admin-top"><a class="brand brand--footer" href="index.php"><span class="brand__mark"><i class="fa-solid fa-leaf"></i></span><span class="brand__words"><strong>EL JARDIN</strong><small>ADMINISTRACION</small></span></a><div class="admin-top__user"><span>Hola, <?= e($_SESSION['admin_nombre'] ?? 'Administrador') ?></span><a class="btn btn--outline-light btn--small" href="logout.php"><i class="fa-solid fa-right-from-bracket"></i> Cerrar sesion</a></div></header>
<section class="admin-heading"><div class="container"><p class="eyebrow eyebrow--light">GESTION DEL RESTAURANTE</p><h1>Panel de <em>administracion.</em></h1><p>Consulta y gestiona las solicitudes de reserva y los mensajes recibidos.</p></div></section>
<section class="admin-content"><div class="container">
    <?php if (!empty($_GET['msg'])): ?><div class="alert alert--success"><i class="fa-solid fa-circle-check"></i><?= e($_GET['msg']) ?></div><?php endif; ?>
    <div class="stats-grid"><article class="stat-card"><span><i class="fa-regular fa-calendar-check"></i></span><small>Total de reservas</small><strong><?= (int) ($stats['total'] ?? 0) ?></strong></article><article class="stat-card"><span><i class="fa-regular fa-clock"></i></span><small>Pendientes</small><strong><?= (int) ($stats['pendientes'] ?? 0) ?></strong></article><article class="stat-card"><span><i class="fa-solid fa-check"></i></span><small>Confirmadas</small><strong><?= (int) ($stats['confirmadas'] ?? 0) ?></strong></article><article class="stat-card"><span><i class="fa-regular fa-envelope"></i></span><small>Mensajes nuevos</small><strong><?= (int) ($messageStats['nuevos'] ?? 0) ?></strong></article></div>
    <div class="admin-section-heading"><div><p class="eyebrow">AGENDA DEL RESTAURANTE</p><h2>Reservas recibidas</h2></div><span class="table-count"><?= count($reservas) ?> registros recientes</span></div>
    <div class="table-shell"><div class="table-responsive"><table class="admin-table"><thead><tr><th>Codigo / Cliente</th><th>Contacto</th><th>Idioma</th><th>Fecha y hora</th><th>Personas</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>
    <?php if (!$reservas): ?><tr><td colspan="7" class="empty-state">Todavia no hay reservas registradas.</td></tr><?php endif; ?>
    <?php foreach ($reservas as $r): ?><tr><td><strong><?= e($r['codigo']) ?></strong><br><span class="table-muted"><?= e($r['nombre']) ?></span><?php if (!empty($r['observaciones'])): ?><details class="table-details"><summary>Ver comentario</summary><?= nl2br(e($r['observaciones'])) ?></details><?php endif; ?></td><td><?= e($r['telefono'] ?: 'No proporcionado') ?><br><span class="table-muted"><?= e($r['correo'] ?: 'Sin correo') ?></span></td><td><?= e(strtoupper($r['idioma'] ?? 'es')) ?></td><td><?= e(date('d/m/Y', strtotime($r['fecha']))) ?><br><span class="table-muted"><?= e(substr($r['hora'], 0, 5)) ?></span></td><td><?= (int) $r['personas'] ?></td><td><span class="status status--<?= strtolower($r['estado']) ?>"><?= e($r['estado']) ?></span></td><td><div class="table-actions">
        <?php if ($r['estado'] !== 'Confirmada'): ?><form method="post"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><input type="hidden" name="id" value="<?= (int) $r['id'] ?>"><button class="action-btn action-btn--confirm" name="accion" value="confirmar" title="Confirmar"><i class="fa-solid fa-check"></i></button></form><?php endif; ?>
        <?php if ($r['estado'] !== 'Cancelada'): ?><form method="post"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><input type="hidden" name="id" value="<?= (int) $r['id'] ?>"><button class="action-btn action-btn--cancel" name="accion" value="cancelar" title="Cancelar"><i class="fa-solid fa-ban"></i></button></form><?php endif; ?>
        <form method="post" onsubmit="return confirm('Eliminar esta reserva?')"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><input type="hidden" name="id" value="<?= (int) $r['id'] ?>"><button class="action-btn action-btn--delete" name="accion" value="eliminar_reserva" title="Eliminar"><i class="fa-solid fa-trash"></i></button></form>
    </div></td></tr><?php endforeach; ?></tbody></table></div></div>
    <div class="admin-section-heading admin-section-heading--messages"><div><p class="eyebrow">BUZON DE CONTACTO</p><h2>Mensajes recibidos</h2></div><span class="table-count"><?= count($mensajes) ?> registros recientes</span></div>
    <div class="message-grid">
        <?php if (!$mensajes): ?><div class="empty-state message-empty">No hay mensajes recibidos.</div><?php endif; ?>
        <?php foreach ($mensajes as $m): ?><article class="message-card"><div class="message-card__top"><span class="status status--<?= strtolower($m['estado']) ?>"><?= e($m['estado']) ?></span><small><?= e(date('d/m/Y H:i', strtotime($m['creado_en']))) ?></small></div><h3><?= e($m['nombre']) ?></h3><p class="message-card__contact"><a href="mailto:<?= e($m['correo']) ?>"><?= e($m['correo']) ?></a><?php if ($m['telefono']): ?> · <?= e($m['telefono']) ?><?php endif; ?></p><p><?= nl2br(e($m['mensaje'])) ?></p><div class="message-actions"><?php if ($m['estado'] === 'Nuevo'): ?><form method="post"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><input type="hidden" name="id" value="<?= (int) $m['id'] ?>"><button class="btn btn--small btn--dark" name="accion" value="leer_mensaje">Marcar como leido</button></form><?php endif; ?><form method="post" onsubmit="return confirm('Eliminar este mensaje?')"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><input type="hidden" name="id" value="<?= (int) $m['id'] ?>"><button class="btn btn--small btn--muted" name="accion" value="eliminar_mensaje">Eliminar</button></form></div></article><?php endforeach; ?>
    </div>
    <p class="admin-back"><a href="index.php"><i class="fa-solid fa-arrow-left"></i> Ver sitio publico</a></p>
</div></section>
</body></html>
