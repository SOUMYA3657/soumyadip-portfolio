'use strict';
// All user-authored text passes through these helpers. No rich HTML fields.
window.UI = (() => {
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  const safeWeb = value => {
    try {
      const u = new URL(value);
      return /^https:\/\/[^/\\\s]/i.test(value) && !/[\s\\]/.test(value) && u.protocol === 'https:' && !u.username && !u.password ? u.href : '';
    } catch { return ''; }
  };
  const asset = value => /^assets\/(?:[\w-]+\/)*[\w-]+\.(?:webp|png|jpe?g|avif)$/i.test(value) && value.startsWith('assets/') ? value : '';
  const validMail = value => /^[\w+-]+(?:\.[\w+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(value);
  // Existing profiles keep their original fields. Ordered lists allow more links and photos.
  const socialLinks = d => d.socials ?? [
    {name:'GitHub',url:d.person.github},{name:'LinkedIn',url:d.person.linkedin}
  ].filter(s=>s.url);
  const photos = d => d.photos ?? (d.person.portrait?[{path:d.person.portrait,alt:''}]:[]);
  const projectKey = s => encodeURIComponent((s.toWellFormed?.()??s).trim().toLowerCase().replace(/\s+/g,'-'));
  const link = (url, html, cls='', label='') => safeWeb(url)
    ? `<a href="${escape(safeWeb(url))}" target="_blank" rel="noopener noreferrer" class="${escape(cls)}"${label?' aria-label="'+escape(label)+'"':''}>${html}</a>` : '';
  const split = s => (s || '').split(',').map(x => x.trim()).filter(Boolean);
  const tagList = (s,n) => split(s).slice(0,n).map(x => `<span>${escape(x)}</span>`).join('');
  const paths = {
    moon:'<path d="M20.7 14.1A9 9 0 0 1 9.9 3.3 9 9 0 1 0 20.7 14.1Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
    doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 12h8m-8 4h6"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
    github:'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.57.11.79-.24.79-.55v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.52-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.19 1.78 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.19-3.11-.12-.3-.52-1.47.12-3.06 0 0 .97-.31 3.17 1.19a11.1 11.1 0 0 1 5.78 0c2.2-1.5 3.16-1.19 3.16-1.19.64 1.59.24 2.76.12 3.06.74.81 1.19 1.85 1.19 3.11 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.06.78 2.15v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .7Z"/>',
    linkedin:'<rect x="1.5" y="1.5" width="21" height="21" rx="2.5" fill="currentColor" stroke="none"/><path stroke="var(--icon-bg,#fff)" stroke-width="2.6" stroke-linecap="square" d="M6.7 10.8v6.9m4.9-6.9v6.9m0-4.5c1-4.2 6.1-4 6.1.3v4.2"/><circle fill="var(--icon-bg,#fff)" stroke="none" cx="6.7" cy="6.7" r="1.53"/>',
    pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 4V3H4v13h1"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    folder:'<path d="M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20"/>',
    plus:'<path d="M5 12h14M12 5v14"/>',
    search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>'
  };
  const icon = (key,size=20) => `<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[key]||''}</svg>`;
  // A supplied résumé stays in dist/resume.pdf. Clear this name to generate it from the profile again.
  const resumePdf = 'Soumyadip_Paria_ML_CV.pdf';
  return {escape, safeWeb, asset, validMail, link, split, tagList, icon, socialLinks, photos, projectKey, resumePdf};
})();
