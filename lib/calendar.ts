import type { ChildDetail } from './pricing';

/** Builds an .ics file with one weekly repeating event per child and downloads it. */
export function downloadCalendar(kids: ChildDetail[], bookingRef: string) {
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const t = (hhmm: string) => hhmm.replace(':', '') + '00';
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Swim Club//Enrolment//EN', 'CALSCALE:GREGORIAN'];
  kids.forEach((k) => {
    const d = k.first;
    const day = d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate());
    lines.push(
      'BEGIN:VEVENT',
      `UID:${bookingRef}-${k.num}@swimclub`,
      'DTSTAMP:' + stamp,
      `DTSTART:${day}T${t(k.shift.start)}`,
      `DTEND:${day}T${t(k.end)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${k.shift.byday.join(',')};COUNT=${k.period.weeks * k.shift.perWeek}`,
      `SUMMARY:Swim class: ${k.label} (${k.group.name})`,
      `DESCRIPTION:Bring a swimsuit\\, cap and towel. Arrive 10 minutes early. Booking ref ${bookingRef}.`,
      'END:VEVENT'
    );
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'swim-classes.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
