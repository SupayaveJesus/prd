document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const container = document.querySelector('.container');
    const heartLayer = document.querySelector('.floating-hearts');
    const moveMedia = window.matchMedia('(pointer: fine) and (min-width: 640px)');

    // Solo movemos el botón "No" en pantallas con puntero fino (no móvil)
    noBtn.addEventListener('mouseover', () => {
        if (!moveMedia.matches) {
            noBtn.style.position = 'relative';
            noBtn.style.left = '0';
            noBtn.style.top = '0';
            return;
        }
        // Obtenemos las dimensiones del contenedor y del botón
        const containerRect = container.getBoundingClientRect();
        const noBtnRect = noBtn.getBoundingClientRect();

        // Calculamos los límites dentro del contenedor para el botón 'No'
        const maxX = containerRect.width - noBtnRect.width;
        const maxY = containerRect.height - noBtnRect.height;

        // Generamos posiciones aleatorias dentro de esos límites
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        // Aplicamos las nuevas posiciones
        noBtn.style.position = 'absolute';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    });

    yesBtn.addEventListener('click', () => {
        alert('¡Gracias! Sé que podemos arreglar esto. Te amo. ❤️');
        spawnHearts(12);
        // Aquí podrías redirigir a otra página o hacer algo más
        // window.location.href = 'otra_pagina.html';
    });

    // Crea corazones flotantes y los elimina tras la animación
    function spawnHearts(count) {
        if (!heartLayer) return;
        for (let i = 0; i < count; i += 1) {
            const heart = document.createElement('span');
            heart.textContent = '❤';
            const size = 14 + Math.random() * 10;
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.bottom = '-10px';
            heart.style.fontSize = `${size}px`;
            heart.style.animationDelay = `${Math.random() * 2}s`;
            heart.style.color = Math.random() > 0.5 ? '#ff6fa5' : '#ef5350';
            heartLayer.appendChild(heart);
            setTimeout(() => heart.remove(), 6000);
        }
    }

    // Lanza corazones de fondo constantes
    setInterval(() => spawnHearts(2), 2500);
});