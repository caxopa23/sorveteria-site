const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const itens = [
  { n: 'Tigela Tradicional', c: 'tigelas', p: 16, i: 'bowl', d: 'Açaí cremoso com banana e granola.' },
  { n: 'Tigela Tropical', c: 'tigelas', p: 22, i: 'bowl', d: 'Açaí, morango, leite condensado e paçoca.' },
  { n: 'Tigela Totty Especial', c: 'tigelas', p: 28, i: 'bowl', d: 'Açaí com Ninho, Nutella, morango e castanha.' },
  { n: 'Copo da Casa 300ml', c: 'copos', p: 14, i: 'cup', d: 'Açaí no copo com granola e leite em pó.' },
  { n: 'Copo Duplo 500ml', c: 'copos', p: 20, i: 'cup', d: 'Camadas de açaí, creme de cupuaçu e banana.' },
  { n: 'Shake de Açaí', c: 'shakes', p: 15, i: 'shake', d: 'Açaí batido com leite e banana.' },
  { n: 'Shake Verde Roxo', c: 'shakes', p: 17, i: 'shake', d: 'Açaí, abacaxi e hortelã.' },
  { n: 'Shake Chocoaçaí', c: 'shakes', p: 18, i: 'shake', d: 'Açaí batido com chocolate e Ovomaltine.' }
];
const tamanhos = [['300 ml', 14], ['500 ml', 19], ['700 ml', 25]];
const adicionais = [['Granola', 2], ['Banana', 2], ['Leite em pó', 2], ['Leite condensado', 2.5], ['Paçoca', 2.5], ['Morango', 3], ['Ovomaltine', 3], ['Castanha', 3.5], ['Nutella', 4]];

const grade = document.getElementById('grade');
function mostrar(filtro) {
  grade.innerHTML = itens.filter(x => filtro === 'todos' || x.c === filtro).map(x =>
    `<article class="card"><svg viewBox="0 0 200 170" role="img" aria-label="${x.n}"><use href="#${x.i}"/></svg><h3>${x.n}</h3><p>${x.d}</p><span class="preco">${brl(x.p)}</span></article>`).join('');
}
document.getElementById('filtros').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#filtros button').forEach(x => x.classList.toggle('ativo', x === b));
  mostrar(b.dataset.f);
});
mostrar('todos');

document.getElementById('tamanhos').innerHTML = tamanhos.map(([n, p], k) =>
  `<label><input type="radio" name="tam" value="${k}"> ${n} - ${brl(p)}</label>`).join('');
document.getElementById('adicionais').innerHTML = adicionais.map(([n, p], k) =>
  `<label><input type="checkbox" value="${k}"> ${n} +${brl(p)}</label>`).join('');

function atualizar() {
  const t = document.querySelector('input[name=tam]:checked');
  const extras = [...document.querySelectorAll('#adicionais input:checked')].map(c => adicionais[c.value]);
  const total = (t ? tamanhos[t.value][1] : 0) + extras.reduce((s, x) => s + x[1], 0);
  const texto = t ? `Açaí de ${tamanhos[t.value][0]}` + (extras.length ? ' com ' + extras.map(x => x[0]).join(', ') : ' sem adicionais') : 'Escolha um tamanho';
  document.getElementById('resumo-texto').textContent = texto;
  document.getElementById('total').textContent = brl(total);
  const pedir = document.getElementById('pedir');
  pedir.href = t ? 'https://wa.me/5541900000000?text=' + encodeURIComponent(`Oi, Totty Açaís! Quero um ${texto.toLowerCase()}. Total: ${brl(total)}`) : '#monte';
}
document.querySelector('.monte').addEventListener('change', atualizar);
atualizar();
