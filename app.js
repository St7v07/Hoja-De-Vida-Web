document.addEventListener('DOMContentLoaded', () => {
  // 1. RASTREO DE PUNTERO CON PUNTO Y HALO MORADO NEÓN
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorDot = document.getElementById('cursorDot');

  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    if (cursorGlow) {
      cursorGlow.style.left = x + 'px';
      cursorGlow.style.top = y + 'px';
    }
    if (cursorDot) {
      cursorDot.style.left = x + 'px';
      cursorDot.style.top = y + 'px';
    }
  });

  document.querySelectorAll('a, button, summary, input, textarea, .card-proyecto').forEach((el) => {
    el.addEventListener('mouseenter', () => cursorDot && cursorDot.classList.add('activo'));
    el.addEventListener('mouseleave', () => cursorDot && cursorDot.classList.remove('activo'));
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

  // 3. VISOR DE PROYECTO CON VISTA PREVIA EN VIVO DE GITHUB PAGES
  const modalProyecto = document.getElementById('modalProyecto');
  const btnVolverModal = document.getElementById('btnVolverModal');
  const modalTitulo = document.getElementById('modalTitulo');
  const modalTech = document.getElementById('modalTech');
  const modalDesc = document.getElementById('modalDesc');
  const modalLinkGithub = document.getElementById('modalLinkGithub');
  const modalLinkLive = document.getElementById('modalLinkLive');
  const contenedorIframe = document.getElementById('contenedorIframe');
  const modalIframe = document.getElementById('modalIframe');
  const btnAtrasHistorial = document.getElementById('btnAtrasHistorial');

  const cerrarModalProyecto = () => {
    if (modalProyecto) {
      modalProyecto.classList.remove('abierto');
      modalProyecto.setAttribute('aria-hidden', 'true');
    }
    if (modalIframe) {
      modalIframe.src = '';
    }
  };

  document.querySelectorAll('.btn-abrir-proyecto').forEach((boton) => {
    boton.addEventListener('click', () => {
      if (!modalProyecto) return;

      const urlLive = boton.dataset.live || '';
      modalTitulo.textContent = boton.dataset.titulo || 'Proyecto';
      modalTech.textContent = boton.dataset.tech || 'Tecnologías';
      modalDesc.textContent = boton.dataset.desc || '';
      modalLinkGithub.href = boton.dataset.repo || 'https://github.com/St7v07';

      if (urlLive && contenedorIframe && modalIframe && modalLinkLive) {
        modalIframe.src = urlLive;
        contenedorIframe.style.display = 'block';
        modalLinkLive.href = urlLive;
        modalLinkLive.style.display = 'inline-flex';
      } else if (contenedorIframe && modalIframe && modalLinkLive) {
        modalIframe.src = '';
        contenedorIframe.style.display = 'none';
        modalLinkLive.style.display = 'none';
      }

      modalProyecto.classList.add('abierto');
      modalProyecto.setAttribute('aria-hidden', 'false');
    });
  });

  if (btnVolverModal) {
    btnVolverModal.addEventListener('click', cerrarModalProyecto);
  }

  if (modalProyecto) {
    modalProyecto.addEventListener('click', (e) => {
      if (e.target === modalProyecto) cerrarModalProyecto();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarModalProyecto();
  });

  if (btnAtrasHistorial) {
    btnAtrasHistorial.addEventListener('click', () => {
      if (modalProyecto && modalProyecto.classList.contains('abierto')) {
        cerrarModalProyecto();
      } else if (window.history.length > 1) {
        window.history.back();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // 4. REPRODUCCIÓN AUTOMÁTICA DE MÚSICA AL ABRIR LA PÁGINA
  const audio = document.getElementById('audioFondo');
  const btnAudio = document.getElementById('btnAudio');
  const controlVolumen = document.getElementById('controlVolumen');

  if (audio && btnAudio) {
    audio.volume = controlVolumen ? parseFloat(controlVolumen.value) : 0.45;

    const actualizarBotonAudio = (reproduciendo) => {
      btnAudio.innerHTML = reproduciendo
        ? '🔊 <span>Sonando</span>'
        : '🔇 <span>Activar música</span>';
    };

    const iniciarAudioAutomatico = async () => {
      try {
        await audio.play();
        actualizarBotonAudio(true);
      } catch {
        actualizarBotonAudio(false);
        const desbloquearEnInteraccion = async () => {
          try {
            await audio.play();
            actualizarBotonAudio(true);
            document.removeEventListener('click', desbloquearEnInteraccion);
            document.removeEventListener('touchstart', desbloquearEnInteraccion);
          } catch {}
        };
        document.addEventListener('click', desbloquearEnInteraccion, { once: true });
        document.addEventListener('touchstart', desbloquearEnInteraccion, { once: true });
      }
    };

    iniciarAudioAutomatico();

    if (controlVolumen) {
      controlVolumen.addEventListener('input', (e) => {
        audio.volume = parseFloat(e.target.value);
      });
    }

    btnAudio.addEventListener('click', async (e) => {
      e.stopPropagation();
      try {
        if (audio.paused) {
          await audio.play();
          actualizarBotonAudio(true);
        } else {
          audio.pause();
          actualizarBotonAudio(false);
        }
      } catch (err) {
        alert('No se pudo reproducir medios/musica.mp3: ' + err.message);
      }
    });
  }

  // 5. ENVÍO DIRECTO POR FORMSPREE (https://formspree.io/f/xjyrvnel)
  const formComentario = document.getElementById('formComentario');
  if (formComentario) {
    formComentario.addEventListener('submit', async (e) => {
      e.preventDefault();
      const boton = formComentario.querySelector('button[type="submit"]');
      const textoOriginal = boton.textContent;
      boton.disabled = true;
      boton.textContent = 'Enviando mensaje...';

      const endpointFormspree = 'https://formspree.io/f/xjyrvnel';

      try {
        const respuesta = await fetch(endpointFormspree, {
          method: 'POST',
          body: new FormData(formComentario),
          headers: { Accept: 'application/json' }
        });

        if (respuesta.ok) {
          alert('¡Mensaje enviado! Llegó directamente a mi correo.');
          formComentario.reset();
        } else {
          const datosError = await respuesta.json().catch(() => ({}));
          const detalle = datosError.errors
            ? datosError.errors.map((err) => err.message).join(', ')
            : 'Verifica que tu formulario esté activo en Formspree.';
          alert('No se pudo enviar: ' + detalle);
        }
      } catch {
        alert('Error de conexión al intentar enviar el mensaje.');
      } finally {
        boton.disabled = false;
        boton.textContent = textoOriginal;
      }
    });
  }
});
