const trazos = {
  brand: '<path d="M3 3h3v11c0 4 2.2 6 6 6s6-2 6-6V3h3v11c0 6-3.1 9-9 9s-9-3-9-9z"/><circle cx="20" cy="7" r="3"/><path d="M20 2v1m0 8v1m-5-5h1m8 0h1m-8-4 1 1m5 5 1 1m0-7-1 1m-5 5-1 1"/>',
  task: '<path d="M9 5h11M9 12h11M9 19h11"/><path d="m3 5 1 1 2-2m-3 8 1 1 2-2m-3 8 1 1 2-2"/>',
  settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1 1.2.9-1.2 2.1-1.4-.5a8 8 0 0 1-1.6.9l-.2 1.5h-2.5l-.3-1.5a8 8 0 0 1-1.7-.7l-1.3.7-1.3-2.1 1.2-1a7 7 0 0 1 0-1.9l-1.2-1 1.3-2.1 1.4.5a8 8 0 0 1 1.6-.9l.2-1.5h2.5l.3 1.5a8 8 0 0 1 1.7.7l1.3-.7 1.3 2.1-1.2 1a7 7 0 0 1 0 1.9Z"/>',
  plus: '<path d="M12 5v14m-7-7h14"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  plan: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/><path d="M10 7h3a2 2 0 0 1 2 2v5M7 10v4a2 2 0 0 0 2 2h5"/>',
  chart: '<path d="M4 19V5"/><path d="M4 19h17"/><rect x="7" y="11" width="3" height="5" rx="1"/><rect x="13" y="8" width="3" height="8" rx="1"/><rect x="19" y="5" width="2" height="11" rx="1"/>',
  graduation: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
  heart: '<path d="M20.8 8.6c0 5.2-8.8 11-8.8 11S3.2 13.8 3.2 8.6a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z"/>',
  edit: '<path d="m14 5 5 5"/><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z"/><path d="M13 20h8"/>',
  hands: '<path d="m7 11 3 2 2-2 2 2 3-2"/><path d="m3 10 4-4 5 2 5-2 4 4-4 7-5 3-5-3z"/><path d="m7 6-2-2M17 6l2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  university: '<path d="m3 9 9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M2 18h20"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  back: '<path d="m14 5-7 7 7 7"/><path d="M7 12h11"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 17v4h14v-4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
  document: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7m-7 4h7"/>',
  activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  sport: '<circle cx="12" cy="12" r="9"/><path d="m12 3 3 6-3 3-6-1-3 1m18 0-6-1-3 6 3 5m-6-5 3-5"/>',
  sparkle: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>'
};

export function icono(nombre, clase = "icon") {
  const trazo = trazos[nombre] || trazos.sparkle;
  return `<svg class="${clase}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${trazo}</svg>`;
}
