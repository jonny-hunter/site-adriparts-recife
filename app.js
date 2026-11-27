/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA ADRIPARTS - SANTA CRUZ DO CAPIBARIBE (PE)
 * Altere aqui o WhatsApp, endereço, link do Google Maps e IDs de tráfego pago.
 * ============================================================================
 */
const ADRI_CONFIG = {
  businessName: "AdriParts",
  whatsappNumber: "5581986512621", // Apenas números com DDI + DDD
  displayPhone: "(81) 98651-2621",
  address: "R. Ver. Rodolfo Francelino Aragão - Nova Santa Cruz, Santa Cruz do Capibaribe - PE, 55190-000",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Adriparts+R.+Ver.+Rodolfo+Francelino+Arag%C3%A3o+-+Nova+Santa+Cruz,+Santa+Cruz+do+Capibaribe+-+PE,+55190-000",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=R.+Ver.+Rodolfo+Francelino+Arag%C3%A3o,+Nova+Santa+Cruz,+Santa+Cruz+do+Capibaribe+-+PE,+55190-000&output=embed",
  defaultWhatsappMessage:
    "Olá, AdriParts! Vi o site e gostaria de solicitar um orçamento / agendar um horário para o meu veículo.",
};

/**
 * Dispara eventos de conversão para Meta Pixel / Google Ads / GTM (se instalados).
 */
function trackConversion(eventName, payload = {}) {
  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName === "booking_submit" ? "Lead" : "Contact", payload);
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...payload });
    }
  } catch {
    // Ignora caso bloqueadores de anúncio estejam ativos no navegador
  }
}

function buildWhatsappUrl(message) {
  const cleanPhone = ADRI_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

function formatBrazilianPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(window.__adriToastTimer);
  window.__adriToastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Preencher dados dinâmicos da configuração
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const addrEl = document.getElementById("displayAddress");
  if (addrEl) addrEl.textContent = ADRI_CONFIG.address;

  const phoneEl = document.getElementById("displayPhone");
  if (phoneEl) phoneEl.textContent = ADRI_CONFIG.displayPhone;

  const mapBtn = document.getElementById("mapsRouteBtn");
  if (mapBtn) mapBtn.href = ADRI_CONFIG.googleMapsUrl;

  const mapIframe = document.getElementById("googleMapIframe");
  if (mapIframe) mapIframe.src = ADRI_CONFIG.googleMapsEmbedUrl;

  // Links diretos de WhatsApp
  document.querySelectorAll(".js-whatsapp-direct").forEach((el) => {
    el.setAttribute("href", buildWhatsappUrl(ADRI_CONFIG.defaultWhatsappMessage));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
    el.addEventListener("click", () => {
      trackConversion("whatsapp_direct_click", {
        location: el.dataset.track || "direct_button",
      });
    });
  });

  // 2. Menu Mobile
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // 3. Seleção rápida por sintoma ou card de serviço -> pré-preenche o agendador
  const serviceSelect = document.getElementById("serviceType");
  const bookingCard = document.querySelector(".booking-card");
  const bookingSection = document.getElementById("agendamento");
  const vehicleInput = document.getElementById("vehicleModel");

  function preselectService(serviceName, sourceBtn) {
    if (serviceSelect) {
      serviceSelect.value = serviceName;
      serviceSelect.classList.remove("has-error");
      const errService = document.getElementById("errService");
      if (errService) errService.textContent = "";
    }

    document.querySelectorAll(".symptom-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.service === serviceName);
    });

    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (bookingCard) {
      bookingCard.classList.add("is-highlighted");
      setTimeout(() => bookingCard.classList.remove("is-highlighted"), 1600);
    }

    if (vehicleInput) {
      setTimeout(() => vehicleInput.focus({ preventScroll: true }), 450);
    }

    showToast(`Serviço selecionado: ${serviceName}`);
    trackConversion("service_preselected", {
      service: serviceName,
      source: sourceBtn?.classList.contains("symptom-pill") ? "symptom_pill" : "service_card",
    });
  }

  document.querySelectorAll(".symptom-pill, .js-select-service").forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceName = btn.dataset.service;
      if (serviceName) preselectService(serviceName, btn);
    });
  });

  // 4. Máscara de telefone e validação do formulário de agendamento
  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingSummary = document.getElementById("bookingSummary");
  const whatsappFallbackLink = document.getElementById("whatsappFallbackLink");
  const resetBookingBtn = document.getElementById("resetBookingBtn");
  const phoneInput = document.getElementById("clientPhone");

  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      e.target.value = formatBrazilianPhone(e.target.value);
    });
  }

  function setFieldError(inputEl, errorElId, message) {
    const errEl = document.getElementById(errorElId);
    if (inputEl) inputEl.classList.toggle("has-error", Boolean(message));
    if (errEl) errEl.textContent = message;
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("clientName");
      const daySelect = document.getElementById("preferredDay");
      const periodSelect = document.getElementById("preferredPeriod");
      const notesInput = document.getElementById("clientNotes");

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const phoneDigits = phone.replace(/\D/g, "");
      const vehicle = vehicleInput.value.trim();
      const service = serviceSelect.value;
      const day = daySelect.value;
      const period = periodSelect.value;
      const notes = notesInput.value.trim();

      let hasError = false;

      if (name.length < 2) {
        setFieldError(nameInput, "errName", "Informe seu nome.");
        hasError = true;
      } else {
        setFieldError(nameInput, "errName", "");
      }

      if (phoneDigits.length < 10) {
        setFieldError(phoneInput, "errPhone", "Informe um WhatsApp válido com DDD.");
        hasError = true;
      } else {
        setFieldError(phoneInput, "errPhone", "");
      }

      if (vehicle.length < 2) {
        setFieldError(vehicleInput, "errVehicle", "Informe o modelo do seu carro.");
        hasError = true;
      } else {
        setFieldError(vehicleInput, "errVehicle", "");
      }

      if (!service) {
        setFieldError(serviceSelect, "errService", "Selecione o serviço ou sintoma.");
        hasError = true;
      } else {
        setFieldError(serviceSelect, "errService", "");
      }

      if (hasError) {
        showToast("Confira os campos destacados antes de enviar.");
        return;
      }

      const whatsappMsg = [
        `Olá, *${ADRI_CONFIG.businessName}*! Gostaria de confirmar um pré-agendamento:`,
        ``,
        `👤 *Nome:* ${name}`,
        `📱 *WhatsApp:* ${phone}`,
        `🚗 *Veículo:* ${vehicle}`,
        `🔧 *Serviço / Sintoma:* ${service}`,
        `📅 *Dia:* ${day}`,
        `⏰ *Turno:* ${period}`,
        notes ? `📝 *Detalhes:* ${notes}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappUrl = buildWhatsappUrl(whatsappMsg);

      trackConversion("booking_submit", {
        service,
        day,
        period,
      });

      if (bookingSummary) {
        bookingSummary.innerHTML = [
          `<strong>Nome:</strong> ${escapeHtml(name)}`,
          `<strong>Veículo:</strong> ${escapeHtml(vehicle)}`,
          `<strong>Serviço:</strong> ${escapeHtml(service)}`,
          `<strong>Preferência:</strong> ${escapeHtml(day)} — ${escapeHtml(period)}`,
        ].join("<br>");
      }

      if (whatsappFallbackLink) {
        whatsappFallbackLink.href = whatsappUrl;
      }

      bookingForm.hidden = true;
      if (bookingSuccess) bookingSuccess.hidden = false;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (resetBookingBtn && bookingForm && bookingSuccess) {
    resetBookingBtn.addEventListener("click", () => {
      bookingSuccess.hidden = true;
      bookingForm.hidden = false;
    });
  }

  // 5. FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });
});

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}
