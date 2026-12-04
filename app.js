document.addEventListener('DOMContentLoaded', () => {
  // 1. RASTREO DE PUNTERO EN PANTALLA
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorRing = document.getElementById('cursorRing');

  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    if (cursorGlow) {
      cursorGlow.style.left = x + 'px';
      cursorGlow.style.top = y + 'px';
    }
    if (cursorRing) {
      cursorRing.style.left = x + 'px';
      cursorRing.style.top = y + 'px';
    }
  });

  document.querySelectorAll('a, button, summary, input, textarea, .card-proyecto').forEach((el) => {
    el.addEventListener('mouseenter', () => cursorRing && cursorRing.classList.add('activo'));
    el.addEventListener('mouseleave', () => cursorRing && cursorRing.classList.remove('activo'));
  });

  // 2. MENÚ DESPLEGABLE SUPERIOR Y MÓVIL
  const dropdown = document.getElementById('dropdownProyectos');
  const dropdownToggle = document.getElementById('dropdownToggle');
  const btnMenu = document.getElementById('btnMenu');
  const navLinks = document.getElementById('navLinks');

  if (dropdownToggle && dropdown) {
    dropdownToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('abierto');
    });
    document.addEventListener('click', () => dropdown.classList.remove('abierto'));
  }

  if (btnMenu && navLinks) {
    btnMenu.addEventListener('click', () => navLinks.classList.toggle('activo'));
  }

  // 3. REPRODUCTOR DE AUDIO (medios/musica.mp3)
  const audio = document.getElementById('audioFondo');
  const btnAudio = document.getElementById('btnAudio');
  const controlVolumen = document.getElementById('controlVolumen');

  if (audio && btnAudio) {
    if (controlVolumen) {
      audio.volume = parseFloat(controlVolumen.value);
      controlVolumen.addEventListener('input', (e) => {
        audio.volume = parseFloat(e.target.value);
      });
    }

    btnAudio.addEventListener('click', async () => {
      try {
        if (audio.paused) {
          await audio.play();
          btnAudio.innerHTML = '🔊 <span>Pausar</span>';
        } else {
          audio.pause();
          btnAudio.innerHTML = '🔇 <span>Sonido</span>';
        }
      } catch (err) {
        console.error('Fallo al reproducir audio:', err);
        alert('Error de audio: ' + err.message + '\nRevisa que exista medios/musica.mp3');
      }
    });
  }
});