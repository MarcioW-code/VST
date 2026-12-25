/* VST · barra superior comum (checklist e propostas): link para o início + usuário + sair. Rola junto com a página. */
(function () {
  if (document.getElementById('vstBar')) return;
  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/assets\/vst-bar\.js.*$/, '') : '../';
  var u = null;
  try { u = window.VSTAuth ? VSTAuth.atual() : JSON.parse(sessionStorage.getItem('vst_usuario_atual') || 'null'); } catch (e) {}
  var b = document.createElement('div'); b.id = 'vstBar';
  b.style.cssText = 'display:flex;align-items:center;gap:10px;padding:6px 14px;background:linear-gradient(135deg,#C8102E,#8f0a21);color:#fff;font:600 13px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;min-height:34px;';
  var a = document.createElement('a'); a.href = base; a.textContent = '‹ Início VST';
  a.style.cssText = 'color:#fff;text-decoration:none;font-weight:700;padding:6px 4px;';
  var m = document.createElement('span'); m.style.cssText = 'flex:1;text-align:right;opacity:.92;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
  m.textContent = u ? ('Olá, ' + (u.nome || 'Gerência')) : '';
  b.appendChild(a); b.appendChild(m);
  if (u) { var x = document.createElement('a'); x.href = base; x.textContent = 'Sair'; x.style.cssText = 'color:#fff;text-decoration:underline;padding:6px 4px;';
    x.onclick = function () { try { if (window.VSTAuth) VSTAuth.sair(); else { sessionStorage.removeItem('vst_usuario_atual'); localStorage.removeItem('vst_dispositivo_v1'); } } catch (e) {} }; b.appendChild(x); }
  document.body.insertBefore(b, document.body.firstChild);
})();
