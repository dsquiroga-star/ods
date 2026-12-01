document.addEventListener("DOMContentLoaded", () => {
  
  // 1. ANIMACIÓN SCROLL REVEAL (Intersection Observer)
  const reveals = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, {
    threshold: 0.15 // Se activa cuando el 15% del elemento es visible
  });

  reveals.forEach((el) => revealObserver.observe(el));


  // 2. SIMULADOR INTERACTIVO DE ALERTA CLIMÁTICA (Demostración en vivo)
  const simularBtn = document.getElementById("simularBtn");
  const alertaCard = document.getElementById("alertaCard");
  const statusText = document.getElementById("statusText");
  const tempDisplay = document.getElementById("tempDisplay");
  const descDisplay = document.getElementById("descDisplay");

  let enAlerta = false;

  simularBtn.addEventListener("click", () => {
    enAlerta = !enAlerta;

    if (enAlerta) {
      alertaCard.classList.add("alert-mode");
      statusText.textContent = "⚠️ ALERTA TEMPRANA ACTIVADA";
      tempDisplay.textContent = "34°C";
      descDisplay.textContent = "Ola de calor y radiación UV extrema detectada. Evite exposición directa.";
      simularBtn.textContent = "✅ Restablecer Monitoreo";
    } else {
      alertaCard.classList.remove("alert-mode");
      statusText.textContent = "Monitoreo Activo • Cuenca";
      tempDisplay.textContent = "22°C";
      descDisplay.textContent = "Calidad del aire óptima • Sin riesgo climático";
      simularBtn.textContent = "⚡ Simular Alerta en Vivo";
    }
  });


  // 3. FORMULARIO DE LLAMADO A LA ACCIÓN (CTA)
  const ctaForm = document.getElementById("ctaForm");
  const emailInput = document.getElementById("emailInput");
  const formMessage = document.getElementById("formMessage");

  ctaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const correo = emailInput.value.trim();

    if (correo) {
      formMessage.textContent = `¡Listo! Hemos registrado ${correo} en el sistema de alertas tempranas.`;
      emailInput.value = "";
    }
  });

});