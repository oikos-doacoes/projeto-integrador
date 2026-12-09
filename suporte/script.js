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
  document
    .querySelectorAll('[data-ajuda]')
    .forEach(
      (b) =>
        (b.onclick = () =>
          Oikos.modal(
            `<div class="max-w-lg mx-auto bg-creme rounded-2xl p-8"><h2 class="text-2xl text-roxo">${b.dataset.ajuda}</h2><p class="mt-3 text-sm">Canal de atendimento ainda a definir.</p></div>`,
          )),
    );
});
