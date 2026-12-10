(function () {
    'use strict';
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            const open = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
        });
    }

    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    document.querySelectorAll('input[type="date"]').forEach(function (field) {
        field.min = localToday;
    });

    // El formulario rápido de Inicio traslada los datos a la página PHP de reservas.
    const quickBooking = document.getElementById('quickBooking');
    if (quickBooking) {
        quickBooking.addEventListener('submit', function (event) {
            if (!quickBooking.reportValidity()) event.preventDefault();
        });
    }
})();
