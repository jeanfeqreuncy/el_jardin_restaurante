<?php
$pageTitle = $pageTitle ?? 'El Jardín | Cocina saludable en el corazón de Cusco';
$activePage = $activePage ?? '';
?>
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#173d2d">
    <meta name="description" content="El Jardín: cocina saludable, opciones vegetarianas y veganas, desayunos, jugos naturales y café de especialidad en Cusco.">
    <title><?= htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8') ?></title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<div class="topbar">
    <div class="container topbar__inner">
        <span><i class="fa-solid fa-location-dot"></i> Plaza de Armas, Cusco</span>
        <div class="topbar__right">
            <a href="tel:+51953727595"><i class="fa-solid fa-phone"></i> +51 953 727 595</a>
            <a href="mailto:reservas@eljardinrestaurantcusco.com"><i class="fa-regular fa-envelope"></i> reservas@eljardinrestaurantcusco.com</a>
        </div>
    </div>
</div>
<header class="site-header">
    <div class="container nav-wrap">
        <a class="brand" href="index.php" aria-label="El Jardín, inicio">
            <span class="brand__mark"><i class="fa-solid fa-leaf"></i></span>
            <span class="brand__words"><strong>EL JARDÍN</strong><small>HEALTHY FOOD &amp; COFFEE</small></span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mainNav"><i class="fa-solid fa-bars"></i></button>
        <nav class="main-nav" id="mainNav">
            <a class="<?= $activePage === 'inicio' ? 'is-active' : '' ?>" href="index.php">Inicio</a>
            <a class="<?= $activePage === 'carta' ? 'is-active' : '' ?>" href="carta.php">Nuestra carta</a>
            <a class="<?= $activePage === 'experiencias' ? 'is-active' : '' ?>" href="experiencias.php">Experiencias</a>
            <a class="<?= $activePage === 'contacto' ? 'is-active' : '' ?>" href="contacto.php">Contacto</a>
            <a class="nav-book <?= $activePage === 'reservas' ? 'is-active' : '' ?>" href="reservas.php">Reservar mesa <i class="fa-solid fa-arrow-right"></i></a>
            <div class="language-switcher" aria-label="Selector de idioma">
                <i class="fa-solid fa-globe" aria-hidden="true"></i>
                <select id="languageSelect" aria-label="Idioma">
                    <option value="es">🇪🇸 Español</option>
                    <option value="en">🇬🇧 English</option>
                    <option value="pt">🇧🇷 Português</option>
                    <option value="fr">🇫🇷 Français</option>
                </select>
            </div>
        </nav>
    </div>
</header>
<main>
