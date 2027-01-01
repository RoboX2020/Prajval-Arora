/* Injects the shared Wrapped header into static pages (Bittle, Playbook). Mirrors components/WrappedHeader.tsx. */
(function () {
  var NAV = [
    ['Projects', '/projects', 'Library'], ['Experience', '/#experience', 'Work history'], ['Open source', '/contributions', 'Merged PRs'],
    ['Resume', '/Prajval_Arora_Resume.pdf', 'PDF'], ['Contact', '/#connect', 'Email'], ['Building', '/building-stuff', 'Making'],
    ['Lab Assistant', '/lab-assistant', 'Lab'], ['AXIS', '/axis', 'Airspace'], ['Get Done', '/get-it-done', 'Focus'],
    ['Bittle', '/projects/bittle', 'Robot dog'], ['Playbook', '/playbook', 'Robotics'], ['Archive', '/v1', 'Earlier site']
  ];
  var path = location.pathname.replace(/\/+$/, '') || '/';
  function cur(h) { return h.split('#')[0] === path ? ' aria-current="page"' : ''; }
  var theme = ''; try { theme = localStorage.getItem('site-theme'); } catch (e) {}
  if (theme === 'light') document.documentElement.classList.add('light');
  var inline = NAV.slice(0, 5).map(function (n) { return '<a href="' + n[1] + '"' + cur(n[1]) + '>' + n[0] + '</a>'; }).join('');
  var panel = NAV.map(function (n) { return '<a class="wh-link" href="' + n[1] + '"' + cur(n[1]) + '>' + n[0] + '<small>' + n[2] + '</small></a>'; }).join('');
  var X = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var B = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var h = document.createElement('div');
  h.innerHTML = '<header class="wh"><div class="wh-in"><a class="wh-logo" href="/">Prajval<i>.</i></a><nav class="wh-nav" aria-label="Site">' + inline +
    '</nav><div class="wh-tools"><button class="wh-btn wh-burger" type="button" aria-label="Open menu" aria-expanded="false">' + B + '</button></div></div>' +
    '<div class="wh-scrim"></div><aside class="wh-panel" role="dialog" aria-label="Site menu"><div class="wh-panel-top"><a class="wh-logo" href="/">Prajval<i>.</i></a>' +
    '<button class="wh-btn wh-close" type="button" aria-label="Close menu">' + X + '</button></div>' + panel + '</aside></header>';
  var el = h.firstChild;
  document.body.insertBefore(el, document.body.firstChild);
  function set(o) { el.classList.toggle('wh-open', o); document.body.classList.toggle('wh-lock', o); el.querySelector('.wh-burger').setAttribute('aria-expanded', o); }
  el.querySelector('.wh-burger').onclick = function () { set(true); };
  el.querySelector('.wh-close').onclick = function () { set(false); };
  el.querySelector('.wh-scrim').onclick = function () { set(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
