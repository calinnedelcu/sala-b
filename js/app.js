/* Sala B — pornire */
(function (PB) {
  'use strict';
  PB.buildNav();
  window.addEventListener('hashchange', PB.render);
  PB.render();
})(window.PB);
