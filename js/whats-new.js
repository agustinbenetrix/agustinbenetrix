(function () {
  var box = document.getElementById('whats-new-cards');
  if (!box) return;
  var limit = parseInt(box.getAttribute('data-limit'), 10) || 3;

  function a(href, text) {
    var l = document.createElement('a');
    l.href = href;
    l.textContent = text;
    return l;
  }
  function el(tag, cls) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }
  function richWhere(p, text) {            // *word* becomes italic
    text.split(/\*(.+?)\*/).forEach(function (part, idx) {
      if (!part) return;
      if (idx % 2) { var em = document.createElement('em'); em.textContent = part; p.appendChild(em); }
      else p.appendChild(document.createTextNode(part));
    });
  }
  function names(list) {
    var f = document.createDocumentFragment();
    list.forEach(function (w, i) {
      if (i > 0) f.appendChild(document.createTextNode(i === list.length - 1 ? ' and ' : ', '));
      f.appendChild(w.url ? a(w.url, w.name) : document.createTextNode(w.name));
    });
    return f;
  }
  function card(item) {
    var c = el('article', 'card');
    if (item.image) {
      var t = a(item.url, '');
      t.className = 'thumb';
      var img = document.createElement('img');
      img.src = item.image.indexOf('/') === -1 ? 'images/' + item.image : item.image.replace(/^\/+/, '');
      img.alt = item.alt || ('First page of ' + item.title);
      img.loading = 'lazy';
      img.onerror = function () { t.remove(); };
      t.appendChild(img);
      c.appendChild(t);
    }
    var w = el('p', 'where'); richWhere(w, item.where); c.appendChild(w);
    var h = el('h3'); h.appendChild(a(item.url, item.title)); c.appendChild(h);
    if (item.with && item.with.length) {
      var wi = el('p', 'with'); wi.appendChild(document.createTextNode('with ')); wi.appendChild(names(item.with)); c.appendChild(wi);
    }
    if (item.actions && item.actions.length) {
      var ac = el('p', 'actions');
      item.actions.forEach(function (x) { ac.appendChild(a(x.url, x.label)); });
      c.appendChild(ac);
    }
    if (item.note) { var n = el('p', 'note'); n.textContent = item.note; c.appendChild(n); }
    return c;
  }

  fetch(box.getAttribute('data-src'), { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (items) {
      if (!Array.isArray(items) || !items.length) return;
      var sorted = items.slice().sort(function (x, y) {
        var a = x.date || '', b = y.date || '';
        return a < b ? 1 : a > b ? -1 : 0;     // newest first, undated last
      });
      var cards = sorted.slice(0, limit).map(card);
      box.textContent = '';
      cards.forEach(function (c) { box.appendChild(c); });
    })
    .catch(function () { /* keep the built-in cards if the data file cannot be read */ });
})();
