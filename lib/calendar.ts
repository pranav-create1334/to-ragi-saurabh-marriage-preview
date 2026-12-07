import { events, wedding } from "./wedding";

function icsDate(value: string) {
  return value.replace(/[-:]/g, "").replace(".000", "");
}

const schedule = [
  { event: events[0], start: "2027-01-15T16:00:00+05:30", end: "2027-01-15T19:00:00+05:30" },
  { event: events[1], start: "2027-01-16T19:00:00+05:30", end: "2027-01-16T23:00:00+05:30" },
  { event: events[2], start: "2027-01-17T19:30:00+05:30", end: "2027-01-17T23:30:00+05:30" },
  { event: events[3], start: "2027-01-17T22:00:00+05:30", end: "2027-01-18T01:00:00+05:30" },
];

function escapeICS(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function toUTC(value: string) {
  return icsDate(new Date(value).toISOString());
}

export function downloadWeddingCalendar() {
  const stamp = toUTC(new Date().toISOString());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ragi and Saurabh//Wedding Celebrations//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Ragi & Saurabh — Wedding Celebrations",
  ];

  for (const item of schedule) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${item.event.id}-2027@ragiandsaurabh.in`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${toUTC(item.start)}`,
      `DTEND:${toUTC(item.end)}`,
      `SUMMARY:${escapeICS(`${item.event.name} — Ragi & Saurabh`)}`,
      `LOCATION:${escapeICS(`${item.event.venue}, ${wedding.city}, ${wedding.region}`)}`,
      `DESCRIPTION:${escapeICS(
        `${item.event.subtitle}. ${item.event.description} Dress code: ${item.event.dress}.`,
      )}`,
      "END:VEVENT",
    );
  }

  lines.push("END:VCALENDAR");

  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "ragi-saurabh-wedding.ics";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
