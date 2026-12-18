document.querySelectorAll('a.email').forEach(function (a) {
  var addr = a.dataset.u + '@' + a.dataset.d;
  a.href = 'mailto:' + addr;
  if (a.textContent.indexOf('(at)') !== -1) a.textContent = addr;
});
