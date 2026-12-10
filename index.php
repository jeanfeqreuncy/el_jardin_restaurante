<?php
$pageTitle = 'El Jardín | Cocina saludable en el corazón de Cusco';
$activePage = 'inicio';
require __DIR__ . '/includes/header.php';
?>
<section class="hero hero--home">
    <div class="hero__shade"></div>
    <div class="container hero__content">
        <p class="eyebrow eyebrow--light"><span></span> COCINA FRESCA · SABORES NATURALES</p>
        <h1>Un Jardín de sabores<br><em>en el corazón de Cusco.</em></h1>
        <p class="hero__lead">Disfruta una experiencia saludable con ingredientes frescos, propuestas vegetarianas y veganas, café de especialidad y mucho más.</p>
        <div class="hero__actions">
            <a class="btn btn--primary" href="carta.php">Descubrir la carta <i class="fa-solid fa-arrow-right"></i></a>
            <a class="btn btn--ghost" href="reservas.php"><i class="fa-regular fa-calendar"></i> Reservar una mesa</a>
        </div>
        <div class="hero__note"><i class="fa-solid fa-location-dot"></i> Plaza de Armas, Cusco</div>
    </div>
    <div class="hero__stamp"><span>FRESCO</span><i class="fa-solid fa-leaf"></i><span>LOCAL</span></div>
</section>

<section class="quick-book-section">
    <div class="container">
        <form class="quick-book" id="quickBooking" action="reservas.php" method="get">
            <div class="quick-book__intro"><span class="mini-label">TU MOMENTO EN EL JARDÍN</span><strong>Reserva tu mesa</strong></div>
            <label><span>Fecha</span><input type="date" name="fecha" required></label>
            <label><span>Hora</span><input type="time" name="hora" required></label>
            <label><span>Personas</span><select name="personas"><option value="1">1 persona</option><option value="2" selected>2 personas</option><option value="3">3 personas</option><option value="4">4 personas</option><option value="5">5 personas</option><option value="6">6 personas</option><option value="7">7 personas</option><option value="8">8 personas</option></select></label>
            <button class="btn btn--dark" type="submit">Consultar <i class="fa-solid fa-arrow-right"></i></button>
        </form>
    </div>
</section>

<section class="section section--intro">
    <div class="container intro-grid">
        <div class="intro-photos">
            <img class="intro-photos__main" src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85" alt="Plato fresco y colorido de cocina saludable">
            <img class="intro-photos__small" src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=85" alt="café servido en una taza">
            <div class="photo-caption"><i class="fa-solid fa-seedling"></i><span>Naturalmente<br>delicioso</span></div>
        </div>
        <div class="intro-copy">
            <p class="eyebrow">BIENVENIDO A EL JARDÍN</p>
            <h2>Comer rico también puede ser <em>sentirse bien.</em></h2>
            <p>En el corazón de Cusco, junto a la Plaza de Armas, encontrarás un espacio para hacer una pausa y disfrutar. Nuestra propuesta combina ingredientes frescos y locales con una mirada creativa de la cocina saludable.</p>
            <p>Tenemos opciones vegetarianas y veganas, desayunos, jugos naturales y café de especialidad, en un ambiente cálido y relajado.</p>
            <a class="text-link" href="experiencias.php">Conoce nuestra esencia <i class="fa-solid fa-arrow-right"></i></a>
        </div>
    </div>
</section>

<section class="section section--cream">
    <div class="container">
        <div class="section-heading section-heading--center">
            <p class="eyebrow">DESCUBRE EL JARDÍN</p>
            <h2>Pequeños momentos,<br><em>grandes sabores.</em></h2>
            <p>Una propuesta para cada momento del día.</p>
        </div>
        <div class="category-grid">
            <a class="category-card" href="carta.php#desayunos">
                <img src="https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=85" alt="Desayuno servido en mesa">
                <span class="category-card__number">01</span>
                <span class="category-card__body"><strong>Desayunos</strong><small>Empieza el día con energía</small></span>
                <span class="category-card__arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
            </a>
            <a class="category-card" href="carta.php#jugos">
                <img src="https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=85" alt="Bebida natural de frutas">
                <span class="category-card__number">02</span>
                <span class="category-card__body"><strong>Jugos naturales</strong><small>Color y frescura en cada vaso</small></span>
                <span class="category-card__arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
            </a>
            <a class="category-card" href="carta.php#cafe">
                <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=85" alt="Taza de café de especialidad">
                <span class="category-card__number">03</span>
                <span class="category-card__body"><strong>Café de especialidad</strong><small>Aromas para disfrutar sin prisa</small></span>
                <span class="category-card__arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
            </a>
        </div>
    </div>
</section>

<section class="section section--special">
    <div class="container special-grid">
        <div class="special-copy">
            <p class="eyebrow eyebrow--light">UN CLASICO DE LA CASA</p>
            <span class="special-number">01 / BEBIDAS ESPECIALES</span>
            <h2>Una pausa con aroma a <em>especias.</em></h2>
            <p>Descubre nuestro té Chai: una mezcla de té negro con canela, cardamomo, jengibre, clavo de olor y pimienta negra. Una bebida aromática, reconfortante y llena de personalidad.</p>
            <a class="btn btn--outline-light" href="carta.php#bebidas">Ver bebidas especiales <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="special-image-wrap">
            <img src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1000&q=85" alt="Té caliente servido en una taza">
            <div class="special-image-label"><span>EL JARDÍN</span><strong>Calidez en<br>cada sorbo</strong></div>
        </div>
    </div>
</section>

<section class="section section--values">
    <div class="container">
        <div class="section-heading section-heading--center">
            <p class="eyebrow">NUESTRA FILOSOFÍA</p>
            <h2>Lo bueno se siente<br><em>en cada detalle.</em></h2>
        </div>
        <div class="values-grid">
            <article class="value-item"><span><i class="fa-solid fa-leaf"></i></span><h3>Ingredientes frescos</h3><p>Elegimos ingredientes frescos y locales para dar vida a cada preparación.</p></article>
            <article class="value-item"><span><i class="fa-solid fa-seedling"></i></span><h3>Opciones para todos</h3><p>Una variedad de alternativas vegetarianas y veganas para disfrutar a tu manera.</p></article>
            <article class="value-item"><span><i class="fa-solid fa-mug-hot"></i></span><h3>Café y buenos momentos</h3><p>Un lugar acogedor para desayunar, conversar o disfrutar tu bebida favorita.</p></article>
            <article class="value-item"><span><i class="fa-solid fa-heart"></i></span><h3>Atención cercana</h3><p>Queremos que cada visita se convierta en una experiencia especial.</p></article>
        </div>
    </div>
</section>

<section class="visit-banner">
    <div class="visit-banner__image"></div>
    <div class="container visit-banner__content">
        <p class="eyebrow eyebrow--light">TE ESPERAMOS</p>
        <h2>Tu mesa favorita<br><em>está en El Jardín.</em></h2>
        <p>Ven a disfrutar de una experiencia fresca y llena de sabor en Cusco.</p>
        <a class="btn btn--primary" href="reservas.php">Reserva tu mesa <i class="fa-solid fa-arrow-right"></i></a>
    </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
