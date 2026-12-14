/* WaziGrowth page engine. Renders the homepage template in home.js:
   {{path}} holes, <sc-if value>, <sc-for list as>, and onClick handlers,
   driven by the Component class's renderVals() and setState(). */
(function () {
  'use strict';

  var pending = false, app = null;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (o) {
    Object.assign(this.state, typeof o === 'function' ? o(this.state) : o);
    schedule();
  };
  DCLogic.prototype.forceUpdate = function () { schedule(); };
  window.DCLogic = DCLogic;

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(path, scopes) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.'), v, i, found = false;
    for (i = 0; i < scopes.length; i++) {
      if (scopes[i] && Object.prototype.hasOwnProperty.call(scopes[i], parts[0])) { v = scopes[i][parts[0]]; found = true; break; }
    }
    if (!found) return undefined;
    for (i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function interp(str, scopes) {
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scopes); return v == null ? '' : String(v); });
  }

  function render(node, scopes, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(interp(node.nodeValue, scopes))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.localName, kids = node.content ? node.content.childNodes : node.childNodes, i;
    if (tag === 'helmet') return;
    if (tag === 'sc-if') {
      var m = WHOLE.exec(node.getAttribute('value') || '');
      if (m && lookup(m[1], scopes)) for (i = 0; i < kids.length; i++) render(kids[i], scopes, out);
      return;
    }
    if (tag === 'sc-for') {
      var lm = WHOLE.exec(node.getAttribute('list') || ''), list = lm ? lookup(lm[1], scopes) : null, as = node.getAttribute('as') || 'item';
      (list || []).forEach(function (item, idx) {
        var s = { $index: idx }; s[as] = item;
        var sc = [s].concat(scopes);
        for (var j = 0; j < kids.length; j++) render(kids[j], sc, out);
      });
      return;
    }
    var el = node.namespaceURI === 'http://www.w3.org/2000/svg' ? document.createElementNS(node.namespaceURI, tag) : document.createElement(tag);
    for (i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], name = a.name, val = a.value, w = WHOLE.exec(val);
      if (name.indexOf('hint-') === 0) continue;
      if (w) {
        var v = lookup(w[1], scopes);
        if (name.indexOf('on') === 0) { if (typeof v === 'function') el.addEventListener(name.slice(2), v); continue; }
        if (name.indexOf('aria-') === 0) { el.setAttribute(name, String(!!v === v ? v : v == null ? '' : v)); continue; }
        if (v === false || v == null) continue;
        el.setAttribute(name, v === true ? '' : String(v));
      } else {
        el.setAttribute(name, interp(val, scopes));
      }
    }
    var sub = [];
    for (i = 0; i < kids.length; i++) render(kids[i], scopes, sub);
    for (i = 0; i < sub.length; i++) el.appendChild(sub[i]);
    out.push(el);
  }

  function draw() {
    pending = false;
    var root = app.root, vals = app.comp.renderVals();
    var opens = Array.prototype.map.call(root.querySelectorAll('details'), function (d) { return d.open; });
    var focusables = Array.prototype.slice.call(root.querySelectorAll('a,button,summary'));
    var fi = focusables.indexOf(document.activeElement);
    var out = [], kids = app.tpl.content.childNodes;
    for (var i = 0; i < kids.length; i++) render(kids[i], [vals], out);
    root.replaceChildren.apply(root, out);
    if (app.drawn) {
      var ds = root.querySelectorAll('details');
      if (ds.length === opens.length) for (var j = 0; j < ds.length; j++) ds[j].open = opens[j];
      if (fi >= 0) { var f = root.querySelectorAll('a,button,summary')[fi]; if (f) f.focus({ preventScroll: true }); }
    }
    app.drawn = true;
    root.setAttribute('data-ready', '');
  }
  function schedule() {
    if (!app || pending) return;
    pending = true;
    (window.requestAnimationFrame || setTimeout)(draw);
  }

  window.WG = {
    mount: function (root, template, Component, breakpoint) {
      var tpl = document.createElement('template');
      tpl.innerHTML = template;
      var mq = window.matchMedia('(max-width: ' + (breakpoint || 760) + 'px)');
      var comp = new Component({ compact: mq.matches });
      app = { root: root, tpl: tpl, comp: comp, drawn: false };
      var onChange = function () { comp.props = { compact: mq.matches }; schedule(); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else mq.addListener(onChange);
      draw();
    }
  };
})();
