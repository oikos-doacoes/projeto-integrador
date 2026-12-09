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
    img: 'img/roupas-inverno.png',
    tags: ['Infantil', 'Roupas'],
    cats: ['Infantil', 'Roupas'],
    qtd: '12 unidades',
    cond: 'Bom estado',
    desc: 'Lote composto por quatro caixas de papelão médias, cheias de acessórios de cabeça variados em bom estado de conservação. Os volumes contêm um sortimento de bonés de aba curva, chapéus de aba larga (em palha e tecido) e toucas de tricô e lã em cores diversas. Todas as peças estão limpas, organizadas e prontas para triagem e uso.',
  },
  higiene: {
    nome: 'Produtos de higiene',
    img: 'img/produtos-higiene.png',
    tags: ['Higiene', 'Infantil', 'Todos', 'Objetos'],
    cats: ['Infantil', 'Higiene'],
    qtd: '6 Caixas (150 produtos)',
    cond: 'Novo',
    desc: 'Lote composto por seis caixas de papelão médias, organizadas com produtos de higiene pessoal novos e lacrados. Os volumes contêm um sortimento variado de frascos de shampoo e condicionador, sabonetes em barra, cremes dentais e escovas de dentes em embalagens individuais. Todos os itens estão limpos, protegidos nas caixas e prontos para triagem e distribuição.',
  },
  infantis: {
    nome: 'Roupas infantis',
    img: 'img/roupas-infantis.png',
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
const etiqueta = (t) =>
  `<span class="bg-limao border border-contorno rounded-full px-3 py-0.5 text-[9px] font-bold uppercase text-contorno">${t}</span>`;

// Fotos dos cards.
const EXTENSOES = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
const FOTO_PADRAO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#E1D2F0"/>' +
      '<text x="200" y="160" font-size="22" text-anchor="middle" fill="#4F2575" font-family="sans-serif">Sem foto</text></svg>',
  );
const foto = (id) => ITENS[id].img || `img/${id}.${EXTENSOES[0]}`;
const imgTag = (id, classe) =>
  `<img src="${foto(id)}" data-id="${id}" data-tentativa="0" alt="${ITENS[id].nome}" class="${classe}" loading="lazy">`;

// Se a imagem falhar: tenta a próxima extensão; no fim, usa a imagem reserva.
document.addEventListener(
  'error',
  (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.id) return;
    const id = img.dataset.id,
      n = Number(img.dataset.tentativa) + 1;
    if (!ITENS[id].img && n < EXTENSOES.length) {
      img.dataset.tentativa = n;
      img.src = `img/${id}.${EXTENSOES[n]}`;
    } else {
      delete img.dataset.id;
      img.src = FOTO_PADRAO;
    }
  },
  true,
);

function mostrarCartoes(ids) {
  document.getElementById('cartoes').innerHTML =
    ids
      .map((id) => {
        const i = ITENS[id];
        return `
    <article class="bg-creme border border-contorno rounded-2xl shadow-carta p-3 flex flex-col">
      <div class="flex flex-wrap gap-2 mb-2">${i.tags.map(etiqueta).join('')}</div>
      ${imgTag(id, 'w-full aspect-[4/3] object-cover rounded-lg')}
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
      ${imgTag(id, 'w-full h-72 md:h-[420px] object-cover rounded-2xl')}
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

// Roda depois que a página carrega
document.addEventListener('DOMContentLoaded', () => {
  // Menu do celular
  const botao = document.getElementById('abrir-menu'),
    movel = document.getElementById('menu-movel');
  botao.addEventListener('click', () => {
    const abriu = movel.classList.toggle('hidden') === false;
    movel.classList.toggle('flex', abriu);
    botao.setAttribute('aria-expanded', abriu);
  });

  mostrarCartoes(['infantis', 'inverno', 'higiene']);

  const comercial = document.getElementById('video-comercial'),
    botaoPlay = document.getElementById('play-comercial');
  const cards = [...document.querySelectorAll('[data-video-card]')];
  const botaoSom = (v) => v.parentElement.querySelector('[data-som]');
  const mudo = (v, sim) => {
    v.muted = sim;
    const b = botaoSom(v);
    if (b) {
      b.textContent = sim ? '🔇' : '🔊';
      b.setAttribute('aria-pressed', String(!sim));
      b.setAttribute('aria-label', sim ? 'Ativar som' : 'Desativar som');
    }
  };
  if (comercial && botaoPlay) {
    botaoPlay.addEventListener('click', () => comercial.play());
    comercial.addEventListener('play', () => {
      botaoPlay.hidden = true;
      cards.forEach((v) => mudo(v, true));
    });
    comercial.addEventListener('ended', () => {
      botaoPlay.hidden = false;
    });
  }

  // Vídeos dos cards: tocam sozinhos (sem som) só quando aparecem na tela
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzir)
    cards.forEach((v) => {
      v.controls = true;
    });
  else if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) e.target.play().catch(() => {});
          else e.target.pause();
        }),
      { threshold: 0.5 },
    );
    cards.forEach((v) => obs.observe(v));
  }

  // Botão de som: liga um card por vez e pausa o vídeo principal
  document.querySelectorAll('[data-som]').forEach((b) =>
    b.addEventListener('click', () => {
      const v = b.parentElement.querySelector('video'),
        ligar = v.muted;
      cards.forEach((o) => mudo(o, true));
      if (ligar) {
        if (comercial) comercial.pause();
        mudo(v, false);
        v.play().catch(() => {});
      }
    }),
  );
});
