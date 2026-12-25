/* VST · login único por PIN (hub, painel, checklist e propostas).
   O PIN é conferido no servidor (Apps Script, aba "Usuarios" da planilha) — nenhum PIN fica neste arquivo.
   Depois do 1º PIN correto o aparelho lembra a pessoa até tocar em "Sair".
   Cadastro de usuários/PIN: tela "Usuários e PIN" do painel (perfil gerencial) ou direto na aba "Usuarios". */
var VSTAuth = (function () {
  var URL = 'https://script.google.com/macros/s/AKfycbw8Q8eVdzpc82Mha724cCMosHEzOn4N3NxxAq3mM9OPhD6Yi4326GEBJ-Avv0tlGHME/exec';
  var K = 'vst_usuario_atual', KD = 'vst_dispositivo_v2', KT = 'vst_pin_tentativas', KR = 'vst_revalidado_em';
  ['vst_sessao_v1', 'vst_dispositivo_v1'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });   // formatos antigos
  function salvar(o) {
    try { sessionStorage.setItem(K, JSON.stringify(o)); } catch (e) {}
    try { localStorage.setItem(KD, JSON.stringify(o)); localStorage.setItem(KR, String(Date.now())); } catch (e) {}
  }
  // limite local de tentativas: 5 erros seguidos bloqueiam por 30 s (o servidor também limita)
  function bloqueadoAte() { try { return Number((JSON.parse(localStorage.getItem(KT) || '{}')).ate || 0); } catch (e) { return 0; } }
  function falhou() {
    try { var t = JSON.parse(localStorage.getItem(KT) || '{}'); t.n = (t.n || 0) + 1; if (t.n >= 5) { t.ate = Date.now() + 30000; t.n = 0; } localStorage.setItem(KT, JSON.stringify(t)); } catch (e) {}
  }
  function pedir(corpo) {
    return fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(corpo) }).then(function (r) { return r.json(); });
  }
  /* Devolve uma Promise: { ok:true, usuario } | { bloqueado:true, segundos } | { ok:false, erro } */
  function entrarPin(pin) {
    pin = String(pin || '').replace(/\D/g, '');
    if (Date.now() < bloqueadoAte()) return Promise.resolve({ bloqueado: true, segundos: Math.ceil((bloqueadoAte() - Date.now()) / 1000) });
    return pedir({ acao: 'login', pin: pin }).then(function (r) {
      if (r && r.ok && r.usuario) { try { localStorage.removeItem(KT); } catch (e) {} salvar(r.usuario); return { ok: true, usuario: r.usuario }; }
      if (r && r.bloqueado) return { bloqueado: true, segundos: r.segundos || 60 };
      falhou(); return { ok: false, erro: (r && r.erro) || 'PIN incorreto.' };
    }).catch(function () { return { ok: false, semRede: true, erro: 'Sem conexão com o servidor. Tente de novo.' }; });
  }
  function atual() {
    try {
      var s = sessionStorage.getItem(K); if (s) return JSON.parse(s);
      var d = JSON.parse(localStorage.getItem(KD) || 'null');
      if (d && d.usuario && d.papel) { sessionStorage.setItem(K, JSON.stringify(d)); return d; }
    } catch (e) {}
    return null;
  }
  function sair() { try { sessionStorage.removeItem(K); localStorage.removeItem(KD); localStorage.removeItem(KR); } catch (e) {} }
  /* No máx. 1x por hora, confere no servidor se a pessoa ainda está ativa. Sem internet: segue como está. */
  function revalidar() {
    var u = atual(); if (!u) return;
    var ult = 0; try { ult = Number(localStorage.getItem(KR) || 0); } catch (e) {}
    if (Date.now() - ult < 3600000) return;
    pedir({ acao: 'validarUsuario', usuario: u.usuario }).then(function (r) {
      if (r && r.ok && r.valido === false) { sair(); location.reload(); }
      else if (r && r.ok && r.valido && r.usuario) salvar(r.usuario);
    }).catch(function () {});
  }
  if (typeof window !== 'undefined') window.addEventListener('load', function () { setTimeout(revalidar, 3000); });
  return { entrarPin: entrarPin, atual: atual, sair: sair, revalidar: revalidar, URL: URL };
})();
