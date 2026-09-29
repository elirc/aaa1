export function encodeCell(text) {
  const safe=/^\s*[=+@-]/.test(text)?"'"+text:text;
  return '"'+safe.replace(/"/g,'""')+'"';
}
