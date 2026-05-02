const EVENT_ISO = "2026-07-18T18:30:00";
const ENDPOINT_URL = "";

function pad2(value) {
  return String(value).padStart(2, "0");
}

const daysEl = document.getElementById("cd-days");
const hoursEl = document.getElementById("cd-hours");
const minsEl = document.getElementById("cd-mins");
const secsEl = document.getElementById("cd-secs");
const countdownBox = document.getElementById("countdown");
const countdownTarget = new Date(EVENT_ISO).getTime();

function updateCountdown() {
  const now = Date.now();
  let diff = countdownTarget - now;

  if (diff <= 0) {
    countdownBox.innerHTML = '<div class="countdown__done">¡Hoy es el gran día! ✨</div>';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);
  const mins = Math.floor(diff / (1000 * 60));
  diff -= mins * (1000 * 60);
  const secs = Math.floor(diff / 1000);

  daysEl.textContent = pad2(days);
  hoursEl.textContent = pad2(hours);
  minsEl.textContent = pad2(mins);
  secsEl.textContent = pad2(secs);
}

updateCountdown();
const countdownTimer = setInterval(updateCountdown, 1000);

const fab = document.getElementById("fab");
window.addEventListener("scroll", () => {
  fab.classList.toggle("show", window.scrollY > 600);
});
fab.addEventListener("click", () => {
  document.getElementById("top").scrollIntoView({ behavior: "smooth" });
});

const togglePrebodaBtn = document.getElementById("togglePreboda");
const prebodaSection = document.getElementById("preboda");
if (togglePrebodaBtn && prebodaSection) {
  togglePrebodaBtn.addEventListener("click", () => {
    const isOpen = prebodaSection.classList.contains("is-visible");
    prebodaSection.classList.toggle("is-visible", !isOpen);
    prebodaSection.classList.toggle("is-hidden", isOpen);
    togglePrebodaBtn.innerHTML = isOpen
      ? 'Hay algo más… <span class="extra-btn__hint">ver preboda</span>'
      : 'Cerrar <span class="extra-btn__hint">ocultar preboda</span>';

    if (!isOpen) {
      prebodaSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

const form = document.getElementById("rsvpForm");
const result = document.getElementById("result");
const submitBtn = form.querySelector('button[type="submit"]');
const attendInputs = form.querySelectorAll('input[name="attend"]');
const guestMinus = document.getElementById("guestMinus");
const guestPlus = document.getElementById("guestPlus");
const guestCountEl = document.getElementById("guestCount");
const guestsInput = document.getElementById("guestsInput");
const guestCards = document.getElementById("guestCards");
const guestsGroup = document.getElementById("guestsGroup");
const preweddingFields = document.getElementById("preweddingFields");
const preweddingLabel = document.getElementById("preweddingLabel");
const preweddingInputs = form.querySelectorAll('input[name="preweddingAttend"]');
const attendYesText = document.getElementById("attendYesText");
const attendNoText = document.getElementById("attendNoText");
const busFields = document.getElementById("busFields");
const busSelect = document.getElementById("busSelect");
const busStopGroup = document.getElementById("busStopGroup");
const busStopInputs = form.querySelectorAll('input[name="busStop"]');
const busLabel = document.getElementById("busLabel");
const busStopLabel = document.getElementById("busStopLabel");
const songInput = document.getElementById("songInput");
const messageInput = document.getElementById("messageInput");
const songField = document.getElementById("songField");
const defaultSubmitHTML = submitBtn.innerHTML;

let guestCount = 1;
const MIN_GUESTS = 1;
const MAX_GUESTS = 5;

function getSelectedAttend() {
  const checked = form.querySelector('input[name="attend"]:checked');
  return checked ? checked.value : "";
}

function isAttending() {
  return getSelectedAttend() === "Sí, asistiré";
}

function getSelectedPreweddingAttend() {
  const checked = form.querySelector('input[name="preweddingAttend"]:checked');
  return checked ? checked.value : "No podré asistir";
}

function getSelectedBusStop() {
  const checked = form.querySelector('input[name="busStop"]:checked');
  return checked ? checked.value : "";
}

function updateBusLabels() {
  if (busLabel) {
    busLabel.textContent = guestCount > 1 ? "¿Necesitáis autobús?" : "¿Necesitas autobús?";
  }
  if (busStopLabel) {
    busStopLabel.textContent = guestCount > 1 ? "¿En qué parada cogeréis el bus?" : "¿En qué parada cogerás el bus?";
  }
}

function updatePreweddingLabel() {
  if (!preweddingLabel) return;
  preweddingLabel.textContent = guestCount > 1 ? "¿Asistiréis también a la preboda?" : "¿Asistirás también a la preboda?";
}

function updateAttendLabels() {
  if (!attendYesText || !attendNoText) return;
  if (guestCount > 1) {
    attendYesText.textContent = "Sí, asistiremos";
    attendNoText.textContent = "No, no podremos asistir";
  } else {
    attendYesText.textContent = "Sí, asistiré";
    attendNoText.textContent = "No, no podré asistir";
  }
}

function resetPreweddingToNo() {
  const defaultPreweddingNo = form.querySelector('input[name="preweddingAttend"][value="No podré asistir"]');
  if (defaultPreweddingNo) defaultPreweddingNo.checked = true;
}

function renderGuestCards() {
  guestCards.innerHTML = "";
  const attending = isAttending();
  const totalCards = attending ? guestCount : 1;

  for (let i = 1; i <= totalCards; i++) {
    const isMain = i === 1;
    const card = document.createElement("div");
    card.className = "guest-card";
    card.innerHTML = `
      <div class="guest-card-head">
        <h3 class="guest-card-title">${attending ? (isMain ? "Contacto principal" : `Invitado ${i}`) : "Tus datos"}</h3>
        ${attending && isMain ? '<p class="guest-card-subtitle">Usaremos estos datos como referencia principal para la confirmación</p>' : ""}
      </div>
      <div class="guest-fields">
        <label for="guest_name_${i}">
          Nombre y apellidos *
          <input type="text" name="guest_name_${i}" id="guest_name_${i}" placeholder="Nombre y apellidos" required />
        </label>
        ${isMain ? `
          <label for="guest_phone_${i}">
            Teléfono ${attending ? "de contacto" : ""} *
            <input type="tel" name="guest_phone_${i}" id="guest_phone_${i}" placeholder="Ej. +34 600 123 456" required />
          </label>
        ` : ""}
        ${attending ? `
          <label for="guest_diet_${i}">
            Alergias / dieta
            <input type="text" name="guest_diet_${i}" id="guest_diet_${i}" placeholder="Vegetariano, sin gluten…" />
          </label>
        ` : ""}
      </div>
    `;
    guestCards.appendChild(card);
  }
}

function updateGuestCount(newCount) {
  guestCount = Math.max(MIN_GUESTS, Math.min(MAX_GUESTS, newCount));
  guestCountEl.textContent = guestCount;
  guestsInput.value = String(guestCount);
  updateAttendLabels();
  updatePreweddingLabel();
  updateBusLabels();
  renderGuestCards();
}

function toggleBusStop() {
  const showBusStop = isAttending() && busSelect.value === "Sí";
  busStopGroup.hidden = !showBusStop;
  busStopInputs.forEach((input) => {
    input.disabled = !showBusStop;
    if (!showBusStop) input.checked = false;
  });
}

function toggleAttendanceFields() {
  const attending = isAttending();
  guestsGroup.classList.toggle("is-hidden", !attending);
  busFields.classList.toggle("is-hidden", !attending);
  songField.classList.toggle("is-hidden", !attending);
  preweddingFields.classList.toggle("is-hidden", !attending);

  if (!attending) {
    busSelect.value = "No";
    busSelect.disabled = true;
    songInput.value = "";
    songInput.disabled = true;
    resetPreweddingToNo();
    preweddingInputs.forEach((input) => { input.disabled = true; });
  } else {
    busSelect.disabled = false;
    songInput.disabled = false;
    preweddingInputs.forEach((input) => { input.disabled = false; });
  }

  updatePreweddingLabel();
  renderGuestCards();
  toggleBusStop();
}

function getGuestsData() {
  const guestsData = [];
  const totalGuests = isAttending() ? guestCount : 1;

  for (let i = 1; i <= totalGuests; i++) {
    const name = document.getElementById(`guest_name_${i}`)?.value.trim() || "";
    const phone = document.getElementById(`guest_phone_${i}`)?.value.trim() || "";
    const diet = document.getElementById(`guest_diet_${i}`)?.value.trim() || "";

    guestsData.push({
      guestNumber: i,
      type: i === 1 ? "Contacto principal" : "Invitado",
      fullName: name,
      phone,
      diet,
    });
  }

  return guestsData;
}

function getFormData() {
  const guestsData = getGuestsData();
  return {
    attend: getSelectedAttend(),
    guests: isAttending() ? guestsInput.value : "1",
    guestsData,
    fullName: guestsData[0]?.fullName || "",
    phone: guestsData[0]?.phone || "",
    diet: guestsData[0]?.diet || "",
    preweddingAttend: isAttending() ? getSelectedPreweddingAttend() : "No podré asistir",
    bus: isAttending() ? busSelect.value : "No",
    busStop: isAttending() && busSelect.value === "Sí" ? getSelectedBusStop() : "",
    song: isAttending() ? songInput.value.trim() : "",
    message: messageInput.value.trim(),
  };
}

function validateForm(data) {
  if (!data.fullName) return "Por favor, indica el nombre y apellidos del contacto principal.";
  if (!data.phone) return "Por favor, añade un teléfono de contacto.";

  for (let i = 0; i < data.guestsData.length; i++) {
    const guest = data.guestsData[i];
    if (!guest.fullName) {
      return `Por favor, completa el nombre del ${i === 0 ? "contacto principal" : `invitado ${i + 1}`}.`;
    }
  }

  if (data.attend === "Sí, asistiré" && data.bus === "Sí" && !data.busStop) {
    return "Por favor, indica en qué parada cogerás el autobús.";
  }

  return "";
}

function showResult(message, isError = false) {
  result.style.display = "block";
  result.textContent = message;
  result.classList.toggle("is-error", isError);
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

attendInputs.forEach((input) => input.addEventListener("change", toggleAttendanceFields));
busSelect.addEventListener("change", toggleBusStop);
guestMinus.addEventListener("click", () => updateGuestCount(guestCount - 1));
guestPlus.addEventListener("click", () => updateGuestCount(guestCount + 1));

updateGuestCount(1);
toggleAttendanceFields();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = getFormData();
  const error = validateForm(data);

  if (error) {
    showResult(error, true);
    return;
  }

  if (!ENDPOINT_URL) {
    showResult("Plantilla preparada. Solo falta conectar tu endpoint de RSVP para el envío real.");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  try {
    const response = await fetch(ENDPOINT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error("No se pudo guardar la confirmación.");

    showResult("¡Gracias! Tu confirmación se ha enviado correctamente.");
    form.reset();
    const defaultAttend = form.querySelector('input[name="attend"][value="Sí, asistiré"]');
    if (defaultAttend) defaultAttend.checked = true;
    resetPreweddingToNo();
    busSelect.value = "No";
    updateGuestCount(1);
    toggleAttendanceFields();
  } catch (error) {
    showResult(`Error: ${error.message}`, true);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = defaultSubmitHTML;
  }
});
