/* Tiny template engine for the DP Arcade pages.
   Reads the page's <template id="page">, fills {{holes}}, repeats <sc-for>,
   shows/hides <sc-if>, wires onClick="{{handler}}", and re-renders on setState. */
(function () {
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = lookup(scope, p); return v == null ? '' : String(v); });
  }
  function child(scope, extra) { var s = Object.create(scope); for (var k in extra) s[k] = extra[k]; return s; }

  function renderList(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, out);
    return out;
  }
  function renderNode(src, scope, out) {
    if (src.nodeType === 3) { out.push(document.createTextNode(interp(src.nodeValue, scope))); return; }
    if (src.nodeType !== 1) return;
    var tag = src.localName;
    if (tag === 'sc-for') {
      var list = lookup(scope, (WHOLE.exec(src.getAttribute('list')) || [])[1] || '') || [];
      var as = src.getAttribute('as') || 'item';
      list.forEach(function (item, idx) {
        var extra = { $index: idx }; extra[as] = item;
        renderList(src.childNodes, child(scope, extra), out);
      });
      return;
    }
    if (tag === 'sc-if') {
      var v = lookup(scope, (WHOLE.exec(src.getAttribute('value')) || [])[1] || '');
      if (v) renderList(src.childNodes, scope, out);
      return;
    }
    var el = src.namespaceURI === SVG_NS ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
    for (var a = 0; a < src.attributes.length; a++) {
      var at = src.attributes[a], name = at.name, val = at.value;
      if (name.indexOf('hint-') === 0) continue;
      var whole = WHOLE.exec(val);
      if (name.indexOf('on') === 0 && whole) {
        var fn = lookup(scope, whole[1]);
        if (typeof fn === 'function') el.addEventListener(name.slice(2).toLowerCase(), fn);
        continue;
      }
      if (whole) {
        var raw = lookup(scope, whole[1]);
        if (raw === false || raw == null) { if (name.indexOf('aria-') === 0) el.setAttribute(name, 'false'); continue; }
        if (raw === true) { el.setAttribute(name, name.indexOf('aria-') === 0 ? 'true' : ''); continue; }
        el.setAttribute(name, String(raw));
        continue;
      }
      el.setAttribute(name, val.indexOf('{{') >= 0 ? interp(val, scope) : val);
    }
    var kids = renderList(src.childNodes, scope, []);
    var target = el.content || el;
    kids.forEach(function (k) { target.appendChild(k); });
    out.push(el);
  }

  window.DCLogic = function DCLogic(props) { this.props = props || {}; this.state = {}; };
  window.DCLogic.prototype.setState = function (o) {
    var patch = typeof o === 'function' ? o(this.state, this.props) : o;
    this.state = Object.assign({}, this.state, patch);
    if (this.__render) this.__render();
  };
  window.DCLogic.prototype.forceUpdate = function () { if (this.__render) this.__render(); };

  window.mountPage = function (Component) {
    var tpl = document.getElementById('page');
    var root = document.getElementById('app');
    var comp = new Component({});
    comp.__render = function () {
      var nodes = renderList(tpl.content.childNodes, comp.renderVals(), []);
      root.replaceChildren.apply(root, nodes);
    };
    comp.__render();
    if (comp.componentDidMount) comp.componentDidMount();
    window.addEventListener('pagehide', function () { if (comp.componentWillUnmount) comp.componentWillUnmount(); });
  };
})();
