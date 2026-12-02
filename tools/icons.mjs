// Sayfalarda kullanılan çizgi ikonlar (24×24, 1.6 çizgi kalınlığı).
// Hizmet ikonları işin kendisinden çizildi: omuzlu mezar taşı, mezar kesiti, çeşme nişi.
export const ICONS = {
  phone: '<path d="M6.7 3.6h2.6l1.4 3.9-2 1.3a12.2 12.2 0 0 0 6.6 6.6l1.3-2 3.9 1.4v2.6a2 2 0 0 1-2.1 2A16.6 16.6 0 0 1 4.7 5.7a2 2 0 0 1 2-2.1z"/>',
  clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.1 2"/>',
  pin: '<path d="M12 21.2s-6.6-5.7-6.6-11.1a6.6 6.6 0 0 1 13.2 0c0 5.4-6.6 11.1-6.6 11.1z"/><circle cx="12" cy="10.1" r="2.3"/>',
  layers: '<path d="M12 4 20.5 8 12 12 3.5 8z"/><path d="M3.5 12 12 16l8.5-4"/><path d="M3.5 16 12 20l8.5-4"/>',
  globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2"/><path d="M12 3.4c2.3 2.4 3.5 5.3 3.5 8.6s-1.2 6.2-3.5 8.6c-2.3-2.4-3.5-5.3-3.5-8.6S9.7 5.8 12 3.4z"/>',
  menu: '<path d="M4 8.5h16"/><path d="M4 15.5h16"/>',
  close: '<path d="M6.5 6.5l11 11"/><path d="M17.5 6.5l-11 11"/>',
  chevL: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  chevR: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  chevD: '<path d="M6.5 9.5 12 15l5.5-5.5"/>',
  plus: '<path d="M12 5.5v13"/><path d="M5.5 12h13"/>',
  route: '<path d="M6 20v-5.5a4.5 4.5 0 0 1 4.5-4.5H19"/><path d="M15 6l4 4-4 4"/>',
  map: '<path d="M9 4.5 3.8 6.4v13.1L9 17.6l6 1.9 5.2-1.9V4.5L15 6.4z"/><path d="M9 4.5v13.1"/><path d="M15 6.4v13.1"/>',
  // Hizmetler
  headstone: '<path d="M6.3 21V7.6A2.6 2.6 0 0 0 8.9 5h6.2a2.6 2.6 0 0 0 2.6 2.6V21"/><path d="M4 21h16"/><path d="M9.6 10.3h4.8"/><path d="M9.6 13.3h4.8"/><path d="M10.6 16.3h2.8"/>',
  grave: '<path d="M2.8 20.5h18.4"/><path d="M4.2 20.5v-2.8h15.6v2.8"/><path d="M5.6 17.7v-3.9h12.8v3.9"/><path d="M14.6 13.8V6.2a1.6 1.6 0 0 1 1.6-1.6h0.6a1.6 1.6 0 0 1 1.6 1.6v7.6"/><path d="M7.5 13.8v-1.6h5.2v1.6"/>',
  repair: '<path d="M6.3 21V7.6A2.6 2.6 0 0 0 8.9 5h6.2a2.6 2.6 0 0 0 2.6 2.6V21"/><path d="M4 21h16"/><path d="M12.4 5.2 11 9.1l2.1 2.4-1.7 3.2 1.3 2.6"/>',
  clean: '<path d="M5.3 21V9.6A2.4 2.4 0 0 0 7.7 7.2h5.6a2.4 2.4 0 0 0 2.4 2.4V21"/><path d="M3.3 21h14.4"/><path d="M19 2.8v4"/><path d="M17 4.8h4"/><path d="M20.3 9.6v2.4"/><path d="M19.1 10.8h2.4"/>',
  vault: '<path d="M2.6 11.2h18.8"/><path d="M5.5 11.2V8.4h13v2.8"/><path d="M15.2 8.4V4.6a1.2 1.2 0 0 1 1.2-1.2h0.6a1.2 1.2 0 0 1 1.2 1.2v3.8"/><path d="M6.2 14.6h11.6v5.6H6.2z"/><path d="M4 13.4v0.01"/><path d="M20 13.4v0.01"/><path d="M4 17v0.01"/><path d="M20 17v0.01"/>',
  fountain: '<path d="M6 21V9.8a6 6 0 0 1 12 0V21"/><path d="M4 21h16"/><path d="M12 10.6v2.2"/><path d="M10.6 12.8h2.8"/><path d="M8.6 17.6h6.8"/><path d="M12 15.1v0.6"/>',
};

// WhatsApp işareti (dolu) – kendi viewBox'ı ile
export const WA_SYMBOL = '<symbol id="i-wa" viewBox="0 0 32 32"><path fill="currentColor" d="M19.11 17.23c-.27-.13-1.58-.78-1.82-.87-.24-.09-.42-.13-.6.13-.18.27-.69.87-.85 1.05-.16.18-.31.2-.58.07-.27-.13-1.12-.41-2.13-1.31-.79-.7-1.32-1.57-1.48-1.83-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.82-1.98-.22-.53-.44-.46-.6-.47h-.51c-.18 0-.47.07-.71.34-.24.27-.93.91-.93 2.22 0 1.31.96 2.58 1.09 2.76.13.18 1.89 2.89 4.57 4.05.64.28 1.14.45 1.53.58.64.2 1.22.17 1.68.1.51-.08 1.58-.65 1.8-1.28.22-.63.22-1.16.16-1.28-.07-.11-.24-.18-.51-.31Z"/><path fill="currentColor" d="M16.03 3.2c-7 0-12.68 5.67-12.68 12.67 0 2.22.58 4.39 1.69 6.31L3.2 28.8l6.78-1.78a12.69 12.69 0 0 0 6.05 1.54h.01c7 0 12.68-5.67 12.68-12.67 0-3.39-1.32-6.57-3.72-8.96A12.58 12.58 0 0 0 16.03 3.2Zm0 23.2h-.01a10.5 10.5 0 0 1-5.35-1.47l-.38-.23-4.02 1.05 1.07-3.92-.25-.4a10.45 10.45 0 0 1-1.61-5.54c0-5.8 4.73-10.53 10.55-10.53 2.81 0 5.46 1.09 7.44 3.08a10.45 10.45 0 0 1 3.08 7.45c0 5.81-4.73 10.53-10.52 10.53Z"/></symbol>';

export const SERVICE_ICON = {
  'mezar-tasi': 'headstone',
  'komple-mezar': 'grave',
  onarim: 'repair',
  temizlik: 'clean',
  lahit: 'vault',
  cesme: 'fountain',
};

// Lahit kesit çizimi (dile bağlı yazı içermez)
export const VAULT_DIAGRAM = `<svg viewBox="0 0 400 330" role="img" aria-labelledby="vault-title" xmlns="http://www.w3.org/2000/svg">
<title id="vault-title">%TITLE%</title>
<g fill="none" stroke="#1a1c1e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
  <path d="M60 140h280v22H60z" fill="#efefeb"/>
  <path d="M80 104h240v36H80z" fill="#f7f7f4"/>
  <path d="M276 104V56a12 12 0 0 0 12-12h12a12 12 0 0 0 12 12v48" fill="#f7f7f4"/>
  <path d="M286 66h16M286 78h16M289 90h10" stroke-width="1.6"/>
  <path d="M20 162h360"/>
</g>
<g stroke="#8b8e8a" stroke-width="1.2" stroke-linecap="round">
  <path d="M30 176l-8 8M58 176l-8 8M86 176l-8 8M342 176l-8 8M370 176l-8 8M30 216l-8 8M370 216l-8 8M30 256l-8 8M370 256l-8 8M30 296l-8 8M58 308l-8 8M342 308l-8 8M370 296l-8 8"/>
</g>
<path d="M72 168v144h256V168" fill="none" stroke="#8b8e8a" stroke-width="1.6" stroke-dasharray="6 6"/>
<path d="M104 228h192v64H104z" fill="#eadfc4" stroke="#7d5d22" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M104 228h44M152 228h44M200 228h44M248 228h48" stroke="#7d5d22" stroke-width="6"/>
</svg>`;

export function sprite(names) {
  const syms = names.map((n) => `<symbol id="i-${n}" viewBox="0 0 24 24">${ICONS[n]}</symbol>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="sprite" aria-hidden="true" focusable="false">${syms}${WA_SYMBOL}</svg>`;
}
