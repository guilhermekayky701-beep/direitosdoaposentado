// Funções do site: dia do pagamento, tamanho da letra, próximo artigo
(function () {
  function $(s, r) { return (r || document).querySelector(s); }

  // Que dia cai o pagamento (benefício de janeiro de 2027, datas por final)
  var MIN = { 1: '25/01', 2: '26/01', 3: '27/01', 4: '28/01', 5: '29/01', 6: '01/02', 7: '02/02', 8: '03/02', 9: '04/02', 0: '05/02' };
  var MAIS = { 1: '01/02', 6: '01/02', 2: '02/02', 7: '02/02', 3: '03/02', 8: '03/02', 4: '04/02', 9: '04/02', 5: '05/02', 0: '05/02' };
  var DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  var f = $('#pagamento');
  if (f && new Date() > new Date(2027, 1, 6)) { f.closest('.ferr').hidden = true; if ($('.grade')) $('.grade').hidden = true; } // atualizar com o mês seguinte
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var fim = $('#final').value, out = $('#dia');
    if (fim === '') { out.innerHTML = '<span class="erro">Escolha o último número do seu benefício.</span>'; }
    else {
      var d = ($('#faixa').value === 'min' ? MIN : MAIS)[fim], p = d.split('/');
      out.innerHTML = '<b>' + DIAS[new Date(2027, p[1] - 1, p[0]).getDay()].replace(/^./, function (c) { return c.toUpperCase(); }) + ', ' + d + '</b>É o dia do pagamento de janeiro para final ' + fim + '.<br><a href="calendario-pagamento-inss-2027.html">Ver os outros meses de 2027</a>';
    }
    out.classList.add('on');
  });

  // Tamanho da letra, lembrado no aparelho
  var t = 1, b = $('#letra');
  try { t = Number(localStorage.getItem('letra')) || 1; } catch (e) {}
  function aplica() { document.documentElement.style.setProperty('--t', t); }
  if (b) { aplica(); b.addEventListener('click', function () { t = t >= 1.3 ? 1 : t + 0.15; aplica(); try { localStorage.setItem('letra', t); } catch (e) {} }); }

  // Barra com o próximo artigo: aparece depois da metade do texto
  var barra = $('.barra'), txt = $('.txt'), fechada = false;
  if (barra && txt) {
    var ver = function () {
      var r = txt.getBoundingClientRect(), prox = $('.prox').getBoundingClientRect();
      var on = !fechada && -r.top > r.height * 0.45 && prox.top > innerHeight;
      barra.classList.toggle('on', on);
    };
    addEventListener('scroll', ver, { passive: true });
    $('button', barra).addEventListener('click', function () { fechada = true; ver(); });
  }
})();
