<?php
require __DIR__ . '/config/database.php';
require __DIR__ . '/config/auth.php';

if (!empty($_SESSION['admin_id'])) {
    header('Location: admin.php');
    exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $usuario = trim($_POST['usuario'] ?? '');
    $password = $_POST['password'] ?? '';
    try {
        $stmt = db()->prepare('SELECT TOP (1) id, usuario, nombre, password_hash FROM dbo.usuarios WHERE usuario = ? AND activo = 1');
        $stmt->execute([$usuario]);
        $user = $stmt->fetch();
        if ($user && password_verify($password, $user['password_hash'])) {
            session_regenerate_id(true);
            $_SESSION['admin_id'] = $user['id'];
            $_SESSION['admin_usuario'] = $user['usuario'];
            $_SESSION['admin_nombre'] = $user['nombre'];
            header('Location: admin.php');
            exit;
        }
        $error = 'Usuario o contrasena incorrectos.';
    } catch (Throwable $e) {
        $error = 'No se pudo conectar con la base de datos. Revisa config/database.php y ejecuta instalar.php.';
    }
}
?>
<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Administracion | El Jardin</title><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"><link rel="stylesheet" href="assets/css/style.css"></head>
<body class="login-page"><div class="login-card"><a class="brand brand--login" href="index.php"><span class="brand__mark"><i class="fa-solid fa-leaf"></i></span><span class="brand__words"><strong>EL JARDIN</strong><small>HEALTHY FOOD &amp; COFFEE</small></span></a><span class="mini-label">AREA PRIVADA</span><h1>Panel de<br><em>administracion.</em></h1><p>Ingresa con tus credenciales para gestionar las reservas y los mensajes.</p><?php if ($error): ?><div class="alert alert--error"><i class="fa-solid fa-triangle-exclamation"></i><?= e($error) ?></div><?php endif; ?><form method="post"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><label class="field"><span>Usuario</span><input name="usuario" required autocomplete="username" autofocus></label><label class="field"><span>Contrasena</span><input type="password" name="password" required autocomplete="current-password"></label><button class="btn btn--dark btn--wide" type="submit">Ingresar <i class="fa-solid fa-arrow-right"></i></button></form><a class="login-back" href="index.php"><i class="fa-solid fa-arrow-left"></i> Volver al sitio web</a></div></body></html>
