// 1) Cores e fontes
tailwind.config = {
  theme: {
    extend: {
      colors: {
        areia: '#E9DDB7',
        creme: '#FEF6E9',
        roxo: '#4F2575',
        contorno: '#2E1A47',
        lilas: '#9B4FD0',
        orquidea: '#C283D1',
        lavanda: '#E1D2F0',
        limao: '#DEF264',
      },
      fontFamily: {
        titulo: ['"Akaya Kanadaka"', 'cursive'],
        corpo: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: { carta: '3px 3px 0 #2E1A47' },
    },
  },
};

// 2) Janelas e avisos
// Protótipo sem servidor: guardamos apenas um "sim/não" de cadastro concluído.
const Oikos = {
  cadastrado() {
    try {
      return localStorage.getItem('oikos-cadastro') === 'sim';
    } catch (e) {
      return false;
    }
  },
  concluirCadastro() {
    try {
      localStorage.setItem('oikos-cadastro', 'sim');
    } catch (e) {}
  },

  // Listas guardadas no navegador:
  //   'oikos-solicitadas' = doações que pedi para retirar
  //   'oikos-publicadas'  = doações que publiquei
  ler(chave) {
    try {
      return JSON.parse(localStorage.getItem(chave)) || [];
    } catch (e) {
      return [];
    }
  },
  guardar(chave, item) {
    try {
      const lista = this.ler(chave).filter((x) => x.id !== item.id); // não repete a mesma doação
      lista.unshift(item); // mais recente primeiro
      localStorage.setItem(chave, JSON.stringify(lista.slice(0, 50)));
      return true;
    } catch (e) {
      return false;
    }
  },

  modal(html) {
    const d = document.createElement('dialog');
    d.innerHTML = `<div class="relative"><button data-fechar aria-label="Fechar"
      class="absolute -top-2 -right-2 z-10 w-9 h-9 rounded-full bg-[#4B0A9E] text-white text-xl font-bold">✕</button>
      <div class="rolagem">${html}</div></div>`;
    document.body.appendChild(d);
    d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-fechar]')) d.close();
    });
    d.addEventListener('close', () => d.remove());
    d.showModal();
    return d;
  },

  aviso(feliz, linhas, rotulo, destino) {
    const rosto = feliz
      ? '<path d="M30 40q8-10 16 0M64 40q8-10 16 0"/><path fill="currentColor" d="M28 60h54q-4 28-27 28T28 60z"/>'
      : '<path d="M28 46q9 8 18 0M62 46q9 8 18 0M38 80q17-16 34 0M91 12q-22 30 0 30t0-30z"/>';
    this.modal(`<div class="max-w-xl mx-auto pb-8">
      <div class="bg-creme border border-contorno rounded-2xl shadow-carta px-6 pt-8 pb-14 text-center text-roxo">
        <svg viewBox="0 0 112 112" class="w-32 mx-auto" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><circle cx="55" cy="56" r="50"/>${rosto}</svg>
        <div class="mt-6 font-titulo text-xl md:text-2xl leading-relaxed">${linhas.map((l) => `<p>${l}</p>`).join('')}</div>
      </div>
      <a href="${destino}" class="block w-72 max-w-full mx-auto -mt-6 relative text-center bg-limao border border-contorno rounded-full shadow-carta py-3 text-lg font-semibold text-roxo">${rotulo} ↗</a>
    </div>`);
  },
};

// 3) Histórico de pedidos
const PEDIDOS_EXEMPLO = [
  {
    status: 'aguardando',
    nome: 'Roupas de inverno',
    foto: 'img/aguardo-resposta.png',
    data: '2026-11-15',
    obs: 'Endereço oculto até o doador aprovar o pedido.',
  },
  {
    status: 'aprovado',
    nome: 'Material escolar (para ONGs)',
    foto: 'img/aprovado.png',
    data: '2026-11-12',
    obs: 'Endereço liberado somente para você · Seg a Sex, 08:00–12:00',
  },
  {
    status: 'rejeitado',
    nome: 'Brinquedos usados',
    foto: 'img/rejeitado.png',
    data: '2026-11-08',
    obs: 'Pedido rejeitado pelo doador · Endereço oculto.',
  },
  {
    status: 'concluido',
    nome: 'Produtos de higiene',
    foto: 'img/concluido.png',
    data: '2026-11-05',
    rotuloData: 'Retirada concluída em',
    obs: '★★★★★ Avaliação enviada',
  },
];

const STATUS = {
  aguardando: { rotulo: 'Aguardando aprovação', cor: 'bg-[#ecf178]' },
  aprovado: { rotulo: 'Aprovado', cor: 'bg-[#dced7a]' },
  rejeitado: { rotulo: 'Rejeitado', cor: 'bg-[#efd3dd]' },
  concluido: { rotulo: 'Concluído', cor: 'bg-[#e7dbf0]' },
};

const escapar = (t) =>
  String(t ?? '').replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ],
  );
const SEM_FOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#E1D2F0"/>' +
      '<text x="50%" y="50%" fill="#4F2575" font-family="sans-serif" font-size="22" text-anchor="middle" dominant-baseline="middle">Sem foto</text></svg>',
  );
const dataBR = (s) => {
  const d = new Date(s.length === 10 ? s + 'T12:00:00' : s);
  return isNaN(d) ? '' : d.toLocaleDateString('pt-BR');
};

// Pedidos reais (feitos na tela Doações) + exemplos
function todosPedidos() {
  const reais = Oikos.ler('oikos-solicitadas').map((it) => ({
    status: 'aguardando',
    nome: it.nome,
    foto: it.foto,
    data: it.data,
    obs: 'Endereço oculto até o doador aprovar o pedido.',
  }));
  return [...reais, ...PEDIDOS_EXEMPLO];
}

const PEDIDOS = todosPedidos();

function cartaoPedido(p, n) {
  const s = STATUS[p.status];
  return `<article class="bg-creme border border-contorno rounded-2xl shadow-carta p-4 grid grid-cols-[80px_1fr] sm:grid-cols-[112px_1fr_auto] gap-4 items-center">
    <img src="${escapar(p.foto || SEM_FOTO)}" alt="${escapar(p.nome)}" onerror="this.onerror=null;this.src='${SEM_FOTO}'" class="w-20 h-20 sm:w-28 sm:h-28 rounded-xl object-cover bg-lavanda">
    <div class="min-w-0">
      <span class="inline-block ${s.cor} border border-contorno rounded-full px-3 py-0.5 text-[10px] font-bold uppercase">${s.rotulo}</span>
      <h2 class="mt-2 text-xl text-roxo leading-tight">${escapar(p.nome)}</h2>
      <p class="text-xs mt-1">${p.rotuloData || 'Solicitado em'} <time>${dataBR(p.data)}</time></p>
      <p class="text-xs mt-1 text-contorno/70">${escapar(p.obs)}</p>
    </div>
    <button data-detalhes="${n}" aria-label="Ver detalhes: ${escapar(p.nome)}" class="col-span-2 sm:col-span-1 border border-roxo rounded-full px-6 py-2 text-xs font-semibold text-roxo hover:bg-lavanda whitespace-nowrap">Ver detalhes ↗</button>
  </article>`;
}

function mostrarPedidos(filtro) {
  const caixa = document.getElementById('pedidos');
  const lista = PEDIDOS.map((p, n) => [p, n]).filter(
    ([p]) => filtro === 'todos' || p.status === filtro,
  );
  caixa.innerHTML =
    lista.map(([p, n]) => cartaoPedido(p, n)).join('') ||
    '<p class="text-sm text-roxo">Nenhum pedido com este status.</p>';
}

function abrirPedido(n) {
  const p = PEDIDOS[n],
    s = STATUS[p.status];
  Oikos.modal(`<div class="max-w-lg mx-auto bg-creme border border-contorno rounded-2xl shadow-carta p-6">
    <img src="${escapar(p.foto || SEM_FOTO)}" alt="${escapar(p.nome)}" onerror="this.onerror=null;this.src='${SEM_FOTO}'" class="w-full h-56 object-cover rounded-xl bg-lavanda">
    <span class="inline-block mt-4 ${s.cor} border border-contorno rounded-full px-3 py-0.5 text-[10px] font-bold uppercase">${s.rotulo}</span>
    <h2 class="mt-2 text-2xl text-roxo">${escapar(p.nome)}</h2>
    <p class="text-sm mt-2">${p.rotuloData || 'Solicitado em'} ${dataBR(p.data)}</p>
    <p class="text-sm mt-1 text-contorno/70">${escapar(p.obs)}</p>
  </div>`);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-detalhes]');
  if (b) abrirPedido(+b.dataset.detalhes);
});


document.addEventListener('DOMContentLoaded', () => {
  // Menu do celular
  const botao = document.getElementById('abrir-menu'),
    movel = document.getElementById('menu-movel');
  botao.addEventListener('click', () => {
    const abriu = movel.classList.toggle('hidden') === false;
    movel.classList.toggle('flex', abriu);
    botao.setAttribute('aria-expanded', abriu);
  });

  const botoes = [...document.querySelectorAll('[data-filtro]')];
  function filtrar(f) {
    botoes.forEach((b) =>
      b.setAttribute('aria-pressed', b.dataset.filtro === f),
    );
    mostrarPedidos(f);
  }
  botoes.forEach((b) => (b.onclick = () => filtrar(b.dataset.filtro)));
  filtrar('todos');
});
