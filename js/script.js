
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1) Filtro de eventos por categoría ---------- */
  const botonesFiltro = document.querySelectorAll('.btn-filter');
  const tarjetas = document.querySelectorAll('.tarjeta-evento');
  const mensajeSinResultados = document.getElementById('sinResultados');

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener('click', function () {
      // Actualiza el estado visual del botón activo
      botonesFiltro.forEach(function (b) { b.classList.remove('active'); });
      boton.classList.add('active');

      const categoria = boton.getAttribute('data-filtro');
      let visibles = 0;

      tarjetas.forEach(function (tarjeta) {
        const categoriaTarjeta = tarjeta.getAttribute('data-categoria');
        const coincide = (categoria === 'todos' || categoria === categoriaTarjeta);

        tarjeta.classList.toggle('d-none', !coincide);
        if (coincide) visibles++;
      });

      // Muestra un mensaje si el filtro no arroja resultados
      mensajeSinResultados.classList.toggle('d-none', visibles !== 0);
    });
  });

  /* ---------- 2) Modal de detalle de evento ---------- */
  const modalEvento = document.getElementById('modalEvento');

  modalEvento.addEventListener('show.bs.modal', function (evento) {
    const boton = evento.relatedTarget; // Botón "Ver más" que disparó el modal

    document.getElementById('modalEventoLabel').textContent = boton.getAttribute('data-titulo');
    document.getElementById('modalDesc').textContent = boton.getAttribute('data-desc');
    document.getElementById('modalLugar').textContent = boton.getAttribute('data-lugar');
    document.getElementById('modalFecha').textContent = boton.getAttribute('data-fecha');
    document.getElementById('modalPrecio').textContent = boton.getAttribute('data-precio');
  });

  /* ---------- 3) Validación simple del formulario de newsletter ---------- */
  const formNewsletter = document.getElementById('formNewsletter');
  const mensajeNewsletter = document.getElementById('mensajeNewsletter');

  formNewsletter.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const campoEmail = document.getElementById('emailNewsletter');
    const email = campoEmail.value.trim();
    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (patronEmail.test(email)) {
      mensajeNewsletter.innerHTML = '<i class="bi bi-check-circle"></i> ¡Gracias! Te has suscrito correctamente.';
      mensajeNewsletter.style.color = '#0F1229';
      formNewsletter.reset();
    } else {
      mensajeNewsletter.innerHTML = '<i class="bi bi-exclamation-circle"></i> Por favor ingresa un correo válido.';
      mensajeNewsletter.style.color = '#3D0A0A';
    }
  });

});
