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

document.addEventListener('DOMContentLoaded', () => {
  // Menu do celular
  const botao = document.getElementById('abrir-menu'),
    movel = document.getElementById('menu-movel');
  botao.addEventListener('click', () => {
    const abriu = movel.classList.toggle('hidden') === false;
    movel.classList.toggle('flex', abriu);
    botao.setAttribute('aria-expanded', abriu);
  });


  const dados = {
    Objeto: [
      'doar-objeto',
      'livros.jpg',
      'Livros para pequenos leitores',
      '8 livros',
      'Bom estado',
      'Oito livros infantis em bom estado, com todas as páginas. Histórias prontas para encontrar novos leitores.',
    ],
    Roupas: [
      'doar-roupas',
      'roupas.jpg',
      'Roupas casuais',
      '',
      'Bom estado',
      'Estou disponibilizando 5 peças de roupa para doação. São peças que podem ganhar uma nova utilidade e ajudar alguém que esteja precisando.',
    ],
    Moveis: [
      'doar-moveis',
      'moveis.jpg',
      'Poltrona Aconchegante',
      '1 unidade',
      'Bom estado',
      'Poltrona usada em bom estado de conservação, confortável e ideal para sala de estar ou quarto. Está disponível para doação, podendo ser útil para alguém que esteja precisando mobiliar sua casa.',
    ],
    Calçados: [
      'doar-calcados',
      'calçados.jpg',
      'Kit de Calçados',
      '4 pares',
      'Bom estado',
      'Conjunto de calçados usados em bom estado de conservação, incluindo tênis, sapatilhas e sapatos. Ideal para quem precisa de calçados para o dia a dia.',
    ],
    Higiene: ['higiene', 'higiene.jpg', '', '', '', ''],
  };
  const form = document.getElementById('doar'),
    foto = document.getElementById('foto');
  function escolher(c) {
    const [img, arq, nome, qtd, cond, desc] = dados[c];
    document
      .querySelectorAll('[data-cat]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === c));
    foto.src = `img/${img}.jpg`;
    document.getElementById('tag').textContent = c;
    document.getElementById('legenda').textContent = 'Foto adicionada · ' + arq;
    Object.entries({
      nome,
      qtd: c === 'Roupas' ? '5 peças' : qtd,
      cond,
      desc,
    }).forEach(([k, v]) => (form.elements[k].value = v));
  }
  document
    .querySelectorAll('[data-cat]')
    .forEach((b) => (b.onclick = () => escolher(b.dataset.cat)));
  document.getElementById('arquivo').onchange = (e) => {
    const a = e.target.files[0];
    if (!a) return;
    foto.src = URL.createObjectURL(a);
    document.getElementById('legenda').textContent =
      'Foto adicionada · ' + a.name;
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    Oikos.aviso(
      true,
      [
        'TUDO CERTO!',
        'Sua solicitação foi registrada!',
        'Obrigado por querer transformar vidas com a gente.',
      ],
      'Acompanhe a sua doação',
      '../histórico/index.html',
    );
  };
  escolher('Objeto');
});
