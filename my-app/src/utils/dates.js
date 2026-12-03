export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export function parseDate(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month-1, day, 12);
}
export function addDays(key, count) { const d=parseDate(key); d.setDate(d.getDate()+count); return dateKey(d); }
export function displayDate(key) { return key ? key.split('-').reverse().join('/') : '—'; }
export function validDate(key) {
  return /^\d{4}-\d{2}-\d{2}$/.test(key) && dateKey(parseDate(key)) === key && Number(key.slice(0,4)) >= 1900;
}
export function validTime(value) { return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value); }
export function monthRange(key) {
  const d=parseDate(key), y=d.getFullYear(), m=d.getMonth();
  return [dateKey(new Date(y,m,1,12)),dateKey(new Date(y,m+1,0,12))];
}
export function changeMonth(key, delta) {const d=parseDate(key); return dateKey(new Date(d.getFullYear(),d.getMonth()+delta,1,12));}
export function monthLabel(key) { return parseDate(key).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}); }
export function monthCells(key) {
  const [first,last]=monthRange(key), leading=parseDate(first).getDay();
  return [...Array(leading).fill(null),...Array.from({length:parseDate(last).getDate()},(_,i)=>addDays(first,i))];
}
