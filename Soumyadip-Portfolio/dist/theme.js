'use strict';
try {
  if (localStorage.getItem('sp-theme') === 'night') document.documentElement.dataset.theme = 'night';
} catch { /* Storage is optional, including on file URLs. */ }
