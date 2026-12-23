const fs = require('node:fs');

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const stamp = new Date().toISOString().slice(0, 19).replace(/[-:]/g, '') + 'Z';
const ids = new Set();
const lines = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Shri Maha Laxmi//Hindu Calendar//EN',
  'CALSCALE:GREGORIAN',
  'X-WR-CALNAME:Shri Maha Laxmi Hindu Calendar',
];

function dateOnly(date) {
  return date.toISOString().slice(0, 10).replace(/-/g, '');
}

function escapeText(value) {
  return value.replace(/[\\;,]/g, '\\$&').replace(/\r\n?|\n/g, '\\n');
}

// RFC 5545 limits physical lines to 75 octets, including continuation spaces.
function fold(line) {
  let result = '';
  let bytes = 0;
  for (const char of line) {
    const width = Buffer.byteLength(char);
    if (bytes + width > 75) {
      result += '\r\n ';
      bytes = 1;
    }
    result += char;
    bytes += width;
  }
  return result;
}

for (const file of fs.readdirSync('.').filter(f => /^\d{4}-events\.json$/.test(f)).sort()) {
  const year = Number(file.slice(0, 4));
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [month, entries] of Object.entries(data)) {
    const index = months.indexOf(month);
    if (index < 0) throw new Error(`Unknown month in ${file}: ${month}`);
    for (const { id, date, event } of entries) {
      const start = new Date(Date.UTC(year, index, date));
      if (!Number.isInteger(date) || start.getUTCMonth() !== index ||
          typeof event !== 'string' || !event.trim()) {
        throw new Error(`Invalid event in ${file}: ${month} ${date} ${event}`);
      }
      // Explicit IDs survive edits. New entries also work without an ID.
      const key = id ?? `${month}-${encodeURIComponent(event.trim().toLowerCase())}`;
      const uid = `${year}-${key}@laxmimandir.com`;
      if (!key || /[\r\n]/.test(uid) || ids.has(uid)) {
        throw new Error(`Provide a unique event id in ${file}: ${event}`);
      }
      ids.add(uid);
      lines.push(
        'BEGIN:VEVENT',
        'UID:' + escapeText(uid),
        'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + dateOnly(start),
        'DTEND;VALUE=DATE:' + dateOnly(new Date(Date.UTC(year, index, date + 1))),
        'SUMMARY:' + escapeText(event),
        'TRANSP:TRANSPARENT',
        'END:VEVENT',
      );
    }
  }
}
if (!ids.size) throw new Error('Refusing to publish an empty calendar');
lines.push('END:VCALENDAR');
fs.writeFileSync('calendar.ics', lines.map(fold).join('\r\n') + '\r\n');
console.log(`Generated calendar.ics with ${ids.size} events`);
