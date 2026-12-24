interface HoursSlot {
  days: string[];
  opens: string;
  closes: string;
}

/** Minutes after midnight for "18:30". */
function minutes(time: string): number {
  const [hour = 0, minute = 0] = time.split(":").map(Number);
  return hour * 60 + minute;
}

/** "Open today until 8 PM" while the studio is open, in the studio's own time zone. */
export function openLine(hours: HoursSlot[], timeZone: string, now = new Date()): string | undefined {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  const current = minutes(`${part("hour")}:${part("minute")}`);
  const slot = hours.find(
    ({ days, opens, closes }) =>
      days.includes(part("weekday")) && current >= minutes(opens) && current < minutes(closes),
  );
  if (!slot) return undefined;
  const close = minutes(slot.closes);
  const hour = Math.floor(close / 60);
  const past = close % 60;
  return `Open today until ${hour % 12 || 12}${past ? `:${String(past).padStart(2, "0")}` : ""} ${hour % 24 >= 12 ? "PM" : "AM"}`;
}

export function initHero(): void {
  // `body` look: tapping a point swaps the suggested session.
  const spots = document.querySelectorAll<HTMLButtonElement>("[data-spot]");
  const answers = document.querySelectorAll<HTMLElement>("[data-answer]");
  spots.forEach((spot) => {
    spot.addEventListener("click", () => {
      spots.forEach((item) => item.setAttribute("aria-pressed", String(item === spot)));
      answers.forEach((answer) => (answer.hidden = answer.dataset.answer !== spot.dataset.spot));
    });
  });

  // `shop` look: without a time zone, the printed hours stay as they are.
  const line = document.querySelector<HTMLElement>("[data-hours]");
  if (line?.dataset.hours && line.dataset.timeZone) {
    const text = openLine(JSON.parse(line.dataset.hours) as HoursSlot[], line.dataset.timeZone);
    if (text) line.textContent = text;
  }
}
