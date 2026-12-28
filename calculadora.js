// Calculadora "Quanto falta para eu me aposentar?"
// Regra geral da aposentadoria por idade urbana (reforma de 2019).
// Os números digitados ficam só no aparelho da pessoa.
(function () {
  function $(id) { return document.getElementById(id); }

  function mostrarLinhaHomem() { $('linha-antes').hidden = $('sexo').value !== 'h'; }
  $('sexo').addEventListener('change', mostrarLinhaHomem);
  mostrarLinhaHomem();

  function erro(texto, campo) {
    $('resultado').innerHTML = '<span class="erro">' + texto + '</span>';
    $('resultado').classList.add('on');
    campo.focus();
  }

  $('calculadora').addEventListener('submit', function (e) {
    e.preventDefault();
    var mulher = $('sexo').value === 'm';
    var idade = parseInt($('idade').value, 10);
    var contrib = parseInt($('contrib').value, 10);

    if (!(idade >= 16 && idade <= 110)) return erro('Escreva a sua idade em anos. Exemplo: 58.', $('idade'));
    if (!(contrib >= 0)) return erro('Escreva quantos anos já contribuiu. Se nunca contribuiu, escreva 0.', $('contrib'));
    if (contrib > idade - 12) return erro('Os anos de contribuição não combinam com a idade. Confira os dois números.', $('contrib'));

    // Quem tem mais anos de contribuição do que os passados desde a reforma já contribuía antes dela
    var hoje = new Date();
    var anosDesdeReforma = (hoje - new Date(2019, 10, 13)) / 31557600000;
    var antes = $('antes').checked || contrib > anosDesdeReforma;

    var idadeMin = mulher ? 62 : 65;
    var contribMin = mulher || antes ? 15 : 20;
    var faltaIdade = Math.max(idadeMin - idade, 0);
    var faltaContrib = Math.max(contribMin - contrib, 0);
    var falta = Math.max(faltaIdade, faltaContrib); // supõe contribuição sem parar
    function anos(n) { return n + (n === 1 ? ' ano' : ' anos'); }
    function faltam(n) { return (n === 1 ? 'falta ' : 'faltam ') + anos(n); }

    var html;
    if (falta === 0) {
      html = '<b>Você pode já ter direito</b>Pela idade e pelo tempo informados, vale conferir no Meu INSS ou pelo telefone 135.';
    } else {
      html = '<b>' + (falta === 1 ? 'Falta' : 'Faltam') + ' cerca de ' + anos(falta) + '</b>Seria por volta de ' + (hoje.getFullYear() + falta) + '. ' +
        (faltaIdade ? 'De idade, ' + faltam(faltaIdade) + '. ' : 'A idade você já tem. ') +
        (faltaContrib ? 'De contribuição, ' + faltam(faltaContrib) + ', se pagar o INSS sem parar. ' : 'O tempo mínimo de contribuição você já tem. ');
    }
    html += '<br>Regra usada: ' + idadeMin + ' anos de idade e ' + contribMin + ' anos de contribuição.' +
      '<br><a class="docs" href="artigo-aposentadoria-por-idade.html#documentos">Veja quais documentos você precisa</a>';
    $('resultado').innerHTML = html;
    $('resultado').classList.add('on');
  });
})();
