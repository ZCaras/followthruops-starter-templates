interface DurationOption {
  minutes?: number;
  label: string;
  price: number | null;
}

interface BookableService {
  id: string;
  name: string;
  durations: DurationOption[];
}

interface HoursSlot {
  days: string[];
  opens: string;
  closes: string;
}

interface BookingData {
  services: BookableService[];
  hours: HoursSlot[];
}

const dayMap: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

function readBookingData(): BookingData {
  const raw = document.getElementById("booking-data")?.textContent || "{}";
  const parsed = JSON.parse(raw) as Partial<BookingData>;
  return {
    services: parsed.services ?? [],
    hours: parsed.hours ?? [],
  };
}

function localIso(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function initBookingModal(): void {
  const { services, hours } = readBookingData();
  const dialog = document.getElementById("booking-dialog");
  const serviceList = document.querySelector("[data-service-list]");
  const durationList = document.querySelector("[data-duration-list]");
  const steps = {
    service: document.querySelector('[data-step="service"]'),
    duration: document.querySelector('[data-step="duration"]'),
    details: document.querySelector('[data-step="details"]'),
    done: document.querySelector('[data-step="done"]'),
  };
  const nextBtn = document.querySelector("[data-book-next]");
  const backBtn = document.querySelector("[data-book-back]");
  const dateInput = document.getElementById("book-date");
  const timeSelect = document.getElementById("book-time");
  const summary = document.querySelector("[data-summary]");
  const nameInput = document.getElementById("book-name");
  const detailsHeading = document.querySelector("[data-details-heading]");

  if (
    !(dialog instanceof HTMLDialogElement) ||
    !(serviceList instanceof HTMLElement) ||
    !(durationList instanceof HTMLElement) ||
    !(nextBtn instanceof HTMLButtonElement) ||
    !(backBtn instanceof HTMLButtonElement) ||
    !(dateInput instanceof HTMLInputElement) ||
    !(timeSelect instanceof HTMLSelectElement) ||
    !(summary instanceof HTMLElement) ||
    !(nameInput instanceof HTMLInputElement)
  ) {
    return;
  }

  const dialogEl = dialog;
  const serviceListEl = serviceList;
  const durationListEl = durationList;
  const nextBtnEl = nextBtn;
  const backBtnEl = backBtn;
  const dateInputEl = dateInput;
  const timeSelectEl = timeSelect;
  const summaryEl = summary;
  const nameInputEl = nameInput;

  const state = {
    step: "service",
    serviceId: "",
    duration: "",
  };

  function hoursForDate(iso: string): HoursSlot | undefined {
    if (!hours.length) {
      return { days: [], opens: "09:00", closes: "17:00" };
    }
    const date = new Date(`${iso}T12:00:00`);
    const weekday = date.getDay();
    return hours.find((slot) => slot.days.some((day) => dayMap[day] === weekday));
  }

  function nextOpenIso(): string {
    const cursor = new Date();
    for (let i = 1; i <= 10; i += 1) {
      cursor.setDate(cursor.getDate() + 1);
      const iso = localIso(cursor);
      if (hoursForDate(iso)) return iso;
    }
    return localIso(new Date());
  }

  function fillTimes(): void {
    const slot = hoursForDate(dateInputEl.value);
    timeSelectEl.innerHTML = "";
    if (!slot) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "Closed this day";
      timeSelectEl.append(option);
      return;
    }
    const openH = Number(slot.opens.split(":")[0]);
    const closeH = Number(slot.closes.split(":")[0]);
    for (let hour = openH; hour < closeH; hour += 1) {
      const option = document.createElement("option");
      const displayHour = hour > 12 ? hour - 12 : hour;
      option.value = `${String(hour).padStart(2, "0")}:00`;
      option.textContent = `${displayHour}:00 ${hour >= 12 ? "PM" : "AM"}`;
      timeSelectEl.append(option);
    }
  }

  function renderServices(): void {
    serviceListEl.innerHTML = "";
    services.forEach((service) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.dataset.serviceId = service.id;
      button.setAttribute("aria-pressed", state.serviceId === service.id ? "true" : "false");
      button.textContent = service.name;
      button.addEventListener("click", () => {
        state.serviceId = service.id;
        renderServices();
      });
      serviceListEl.append(button);
    });
  }

  function renderDurations(): void {
    durationListEl.innerHTML = "";
    const service = services.find((item) => item.id === state.serviceId);
    (service?.durations ?? []).forEach((duration) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.setAttribute(
        "aria-pressed",
        String(state.duration) === String(duration.minutes) ? "true" : "false",
      );
      const price =
        duration.price === 0 ? "Free" : duration.price == null ? "" : `$${duration.price}`;
      button.textContent = price ? `${duration.label} · ${price}` : duration.label;
      button.addEventListener("click", () => {
        state.duration = String(duration.minutes ?? "");
        renderDurations();
      });
      durationListEl.append(button);
    });
  }

  function showStep(step: string): void {
    state.step = step;
    Object.entries(steps).forEach(([key, node]) => {
      if (node instanceof HTMLElement) node.hidden = key !== step;
    });
    backBtnEl.hidden = step === "service" || step === "done";
    if (detailsHeading instanceof HTMLElement) {
      const service = services.find((item) => item.id === state.serviceId);
      const detailsNumber = service?.durations.length ? 3 : 2;
      detailsHeading.textContent = `${detailsNumber}. Pick a time and your details`;
    }
    nextBtnEl.textContent =
      step === "details" ? "Review request" : step === "done" ? "Close" : "Continue";
  }

  function openBooking(trigger: Element | null): void {
    const serviceId = trigger?.getAttribute("data-service") || "";
    const duration = trigger?.getAttribute("data-duration") || "";
    state.serviceId = serviceId;
    state.duration = duration;
    renderServices();
    if (serviceId && duration) {
      renderDurations();
      showStep("details");
    } else if (serviceId) {
      renderDurations();
      showStep("duration");
    } else {
      showStep("service");
    }
    dateInputEl.value = nextOpenIso();
    fillTimes();
    document.body.classList.add("booking-open");
    dialogEl.showModal();
  }

  function closeBooking(): void {
    dialogEl.close();
    document.body.classList.remove("booking-open");
  }

  document.querySelectorAll("[data-book]").forEach((button) => {
    button.addEventListener("click", () => openBooking(button));
  });
  document.querySelector("[data-book-close]")?.addEventListener("click", closeBooking);
  dialogEl.addEventListener("close", () => document.body.classList.remove("booking-open"));
  dateInputEl.addEventListener("change", fillTimes);

  nextBtnEl.addEventListener("click", () => {
    if (state.step === "service") {
      if (!state.serviceId) return;
      renderDurations();
      const service = services.find((item) => item.id === state.serviceId);
      if (!service?.durations.length) {
        state.duration = "";
        showStep("details");
      } else if (service.durations.length === 1) {
        state.duration = String(service.durations[0]?.minutes ?? "");
        showStep("details");
      } else {
        showStep("duration");
      }
      return;
    }
    if (state.step === "duration") {
      if (!state.duration) return;
      showStep("details");
      return;
    }
    if (state.step === "details") {
      if (!hoursForDate(dateInputEl.value) || !timeSelectEl.value) {
        timeSelectEl.focus();
        return;
      }
      const service = services.find((item) => item.id === state.serviceId);
      const name = nameInputEl.value.trim() || "Guest";
      summaryEl.textContent = `${name} selected ${service?.name || "a service"} (${state.duration || "flexible"} min) on ${dateInputEl.value} at ${timeSelectEl.value}.`;
      showStep("done");
      return;
    }
    closeBooking();
  });

  backBtnEl.addEventListener("click", () => {
    if (state.step === "details") showStep(state.duration ? "duration" : "service");
    else if (state.step === "duration") showStep("service");
  });

  if (new URLSearchParams(window.location.search).get("book") === "1") {
    openBooking(document.querySelector("[data-book]"));
  }
}

/**
 * Real clients: "Book" on a named service goes straight to that service in the
 * client's booking system. Every other Book button opens the short picker.
 */
export function initLiveBooking(): void {
  const dialog = document.getElementById("booking-live");
  if (!(dialog instanceof HTMLDialogElement)) return;
  document.querySelectorAll<HTMLElement>("[data-book]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.service;
      const link = id && dialog.querySelector<HTMLAnchorElement>(`[data-live-service="${CSS.escape(id)}"]`);
      if (link) {
        link.click();
        return;
      }
      document.body.classList.add("booking-open");
      dialog.showModal();
    });
  });
  dialog.querySelector("[data-live-close]")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => document.body.classList.remove("booking-open"));
}
