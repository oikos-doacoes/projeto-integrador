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

// 3) Doações
// Itens do vídeo, cartões, filtro e janela de detalhes.
const ITENS = {
  brinquedos: {
    nome: 'Brinquedos infantis',
    tags: ['Infantil'],
    cats: ['Infantil', 'Brinquedos'],
    qtd: '70 brinquedos',
    cond: 'Bom estado',
    desc: 'Lote composto por duas caixas de papelão repletas de brinquedos infantis variados, em bom estado de conservação para reaproveitamento. O conjunto inclui: • Ursinhos, macaquinho, coelhinha, porquinho rosa, personagens de animação e bichinhos de tamanhos variados. Uma boneca estilo Barbie e peças plásticas rosas. Dinossauros de plástico, carrinhos, caminhõezinhos e pacotes com pequenos brinquedos colecionáveis. Ideal para instituições de caridade, creches, bazares beneficentes ou famílias com crianças de diferentes idades.',
  },
  inverno: {
    nome: 'Roupas de inverno',
    tags: ['Infantil', 'Roupas'],
    cats: ['Infantil', 'Roupas'],
    qtd: '12 unidades',
    cond: 'Bom estado',
    desc: 'Lote composto por quatro caixas de papelão médias, cheias de acessórios de cabeça variados em bom estado de conservação. Os volumes contêm um sortimento de bonés de aba curva, chapéus de aba larga (em palha e tecido) e toucas de tricô e lã em cores diversas. Todas as peças estão limpas, organizadas e prontas para triagem e uso.',
  },
  higiene: {
    nome: 'Produtos de higiene',
    tags: ['Higiene', 'Infantil', 'Todos', 'Objetos'],
    cats: ['Infantil', 'Higiene'],
    qtd: '6 Caixas (150 produtos)',
    cond: 'Novo',
    desc: 'Lote composto por seis caixas de papelão médias, organizadas com produtos de higiene pessoal novos e lacrados. Os volumes contêm um sortimento variado de frascos de shampoo e condicionador, sabonetes em barra, cremes dentais e escovas de dentes em embalagens individuais. Todos os itens estão limpos, protegidos nas caixas e prontos para triagem e distribuição.',
  },
  infantis: {
    nome: 'Roupas infantis',
    tags: ['Infantil', 'Feminino'],
    cats: ['Infantil', 'Roupas'],
    qtd: '45 peças',
    cond: 'Bom estado',
    desc: 'Lote composto por quatro pilhas organizadas de roupas dobradas em bom estado de conservação. O conjunto inclui um sortimento variado de camisetas e blusas (lisas e estampadas, incluindo modelos infantis e adultos), além de calças e peças em tecidos leves e malha em cores diversas. Todas as peças estão limpas, dobradas e prontas para triagem e uso.',
  },
  usados: {
    nome: 'Brinquedos usados',
    tags: ['Infantil'],
    cats: ['Infantil', 'Brinquedos'],
    qtd: '200 brinquedos',
    cond: 'Usados em bom estado',
    desc: 'Lote estimado em aproximadamente duzentas unidades de brinquedos infantis usados em bom estado de conservação, acondicionados em seis caixas de papelão. O conjunto inclui bonecas, miniaturas, figuras de ação, fantasias e máscaras de personagens, jogos em caixa, kits em saquinhos plásticos e acessórios diversos em cores variadas. Os itens estão organizados e prontos para triagem e reutilização.',
  },
  escolar: {
    nome: 'Material escolar (para ONGS)',
    tags: ['Infantil', 'Objetos'],
    cats: ['Infantil', 'Material escolar'],
    qtd: '350 itens',
    cond: 'Novos',
    desc: 'Lote composto por aproximadamente quarenta e cinco sacolas de papel kraft preenchidas com kits completos de material escolar (contendo cadernos, estojos, caixas de lápis de cor, canetas, borrachas e itens de papelaria variados), acompanhado de cerca de trinta e cinco mochilas escolares infantis de costas em cores e estampas diversas. Todos os itens encontram-se organizados em kits individuais e prontos para distribuição imediata.',
  },
};

const IMAGENS = {
  brinquedos: 'img/brinquedos.png',
  inverno: 'img/roupas-frio.png',
  higiene: 'img/higienicos.png',
  infantis: 'img/roupas-crianca.png',
  usados: 'img/brinquedos-usados.png',
  escolar: 'img/mochila-ongs.png',
};
const imgSrc = (id) => IMAGENS[id] || `img/${id}.jpg`;

// Quadro mostrado se a foto não for encontrada (evita o ícone de imagem quebrada)
const SEM_FOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#E1D2F0"/>' +
      '<text x="50%" y="50%" fill="#4F2575" font-family="sans-serif" font-size="22" text-anchor="middle" dominant-baseline="middle">Sem foto</text></svg>',
  );
const fotoErro = `this.onerror=null;this.src='${SEM_FOTO}'`;

const etiqueta = (t) =>
  `<span class="bg-limao border border-contorno rounded-full px-3 py-0.5 text-[9px] font-bold uppercase text-contorno">${t}</span>`;

function mostrarCartoes(ids) {
  document.getElementById('cartoes').innerHTML =
    ids
      .map((id) => {
        const i = ITENS[id];
        return `
    <article class="bg-creme border border-contorno rounded-2xl shadow-carta p-3 flex flex-col">
      <div class="flex flex-wrap gap-2 mb-2">${i.tags.map(etiqueta).join('')}</div>
      <img src="${imgSrc(id)}" alt="${i.nome}" onerror="${fotoErro}" class="w-full aspect-[4/3] object-cover rounded-lg bg-lavanda">
      <h3 class="mt-3 mb-2 text-lg text-lilas">${i.nome}</h3>
      <button data-item="${id}" class="mt-auto border border-roxo rounded-lg py-1.5 text-xs font-semibold text-roxo hover:bg-lavanda">Ver detalhes ↗</button>
    </article>`;
      })
      .join('') ||
    '<p class="col-span-full text-center text-roxo">Nenhuma doação nesta categoria ainda.</p>';
}

function abrirDetalhes(id) {
  const i = ITENS[id],
    ok = Oikos.cadastrado();
  const campo = (r, v) =>
    `<div class="border border-lilas/60 rounded-lg px-2 py-1.5 bg-white/40"><p class="text-[10px] font-bold text-roxo">${r}</p><p class="text-xs">${v}</p></div>`;
  const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']
    .map(
      (d) =>
        `<span class="bg-lavanda border border-roxo/50 rounded-md px-2 py-0.5 text-[10px]">✓ ${d}</span>`,
    )
    .join('');
  const d =
    Oikos.modal(`<div class="bg-creme border border-contorno rounded-2xl shadow-carta p-5 grid md:grid-cols-[220px_1fr] gap-6">
    <div class="text-center">
      <div class="text-left mb-3">${etiqueta('Infantil')}</div>
      <img src="${imgSrc(id)}" alt="${i.nome}" onerror="${fotoErro}" class="w-full h-72 md:h-[420px] object-cover rounded-2xl bg-lavanda">
      <p class="font-titulo text-lg text-lilas my-2">${i.nome}</p>
      <button data-solicitar class="w-full rounded-lg py-3 text-sm font-semibold text-white ${ok ? 'bg-roxo' : 'bg-gray-500'}">Solicitar para retirar doação</button>
    </div>
    <div class="space-y-3">
      <section class="border border-lilas/60 rounded-xl p-3">
        <h2 class="text-lg text-roxo mb-2">Informações da doação</h2>
        <div class="grid sm:grid-cols-[130px_1fr] gap-3">
          <div class="space-y-2">${campo('Quantidade', i.qtd)}${campo('Nome do item', i.nome)}${campo('Condição', i.cond)}</div>
          <div>${campo('Descrição', i.desc)}</div>
        </div>
      </section>
      <section class="border border-lilas/60 rounded-xl p-3 space-y-2">
        <h2 class="text-lg text-roxo">Local e disponibilidade</h2>
        ${campo('Cep', '01134-901')}
        <p class="text-[10px] text-gray-600">Ficará escondido até aprovar. Só o solicitante aprovado terá acesso.</p>
        ${campo('Endereço', 'Avenida Rudge, 700, Barra Funda, São Paulo - SP, CEP 01134-901')}
        <p class="text-[10px] font-bold text-roxo">Dias disponíveis</p><div class="flex flex-wrap gap-1">${dias}</div>
        ${campo('Horário disponível', '08:00–12:00')}
        <p class="text-[10px] text-gray-600">Seu bairro é público. Endereço e contato são privados.</p>
        ${campo('Distancia de você', '<b>Destino (a 2 km de distância):</b> Avenida Mário de Andrade, 664, Barra Funda, São Paulo - SP, CEP 01156-001')}
      </section>
    </div></div>`);
  d.querySelector('[data-solicitar]').addEventListener('click', () => {
    d.close();
    if (Oikos.cadastrado())
      Oikos.aviso(
        true,
        [
          'TUDO CERTO!',
          'Sua solicitação foi registrada!',
          'Acreditamos que gentileza e justiça andam juntas.',
          'Obrigado por cuidar desse espaço com a gente.',
        ],
        'Acompanhe a sua doação',
        '../histórico/index.html',
      );
    else
      Oikos.aviso(
        false,
        [
          'OPS! Parece que seu pedido foi negado!',
          'Conclua seu cadastro para tentar novamente.',
        ],
        'Cadastre-se',
        '../cadastro/index.html',
      );
  });
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-item]');
  if (b) abrirDetalhes(b.dataset.item);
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
    mostrarCartoes(
      Object.keys(ITENS).filter(
        (id) => f === 'Todas' || ITENS[id].cats.includes(f),
      ),
    );
  }
  botoes.forEach((b) => (b.onclick = () => filtrar(b.dataset.filtro)));
  document.getElementById('filtrar').onclick = () => botoes[0].focus();
  filtrar('Infantil');
});
