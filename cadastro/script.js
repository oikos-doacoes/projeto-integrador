// 1) Cores e fontes
tailwind.config = {
  theme: { extend: {
    colors: {
      areia: '#E9DDB7', creme: '#FEF6E9', roxo: '#4F2575', contorno: '#2E1A47',
      lilas: '#9B4FD0', orquidea: '#C283D1', lavanda: '#E1D2F0', limao: '#DEF264'
    },
    fontFamily: {
      titulo: ['"Akaya Kanadaka"', 'cursive'],
      corpo: ['Inter', 'system-ui', 'sans-serif']
    },
    boxShadow: { carta: '3px 3px 0 #2E1A47' }
  } }
};

// 2) Textos legais
// Preencha os dados abaixo: eles aparecem no cabeçalho e no final dos dois documentos.
const OIKOS_INFO = {
  nome: 'Oikos',
  data: '[DATA DE PUBLICAÇÃO]',
  responsavel: '[NOME DO RESPONSÁVEL OU DA ORGANIZAÇÃO]',
  email: '[E-MAIL DE CONTATO]',
  site: '[ENDEREÇO DO SITE]'
};

// Formato do texto: "# " = título de seção, "## " = subtítulo, "- " = item de lista,
// **negrito**, {nome} {data} {responsavel} {email} {site} = valores de OIKOS_INFO.
const DOCS = {
  termos: {
    titulo: 'Termos de Uso',
    aceite: 'Li e concordo com os Termos de Uso.',
    texto: `
# 1. Apresentação
Bem-vindo ao **{nome}**!
Esta plataforma foi desenvolvida com o objetivo de incentivar a solidariedade e facilitar a conexão entre pessoas interessadas em doar roupas, objetos e outros itens e aquelas que necessitam recebê-los, contribuindo para o desenvolvimento e o bem-estar da comunidade local.
Estes Termos de Uso estabelecem as condições e regras para utilização da plataforma, bem como os direitos e as responsabilidades dos usuários.
Ao acessar, realizar cadastro ou utilizar qualquer funcionalidade do site, o usuário declara estar ciente e de acordo com as condições estabelecidas neste documento.

# 2. Cadastro e criação de conta
Para utilizar determinadas funcionalidades da plataforma, é necessário realizar um cadastro e criar uma conta de usuário.
Durante o registro, poderão ser solicitadas informações como:
- Nome completo;
- CPF;
- Endereço residencial;
- Cidade e bairro;
- Endereço de e-mail;
- Número de telefone;
- Senha de acesso.
O usuário compromete-se a fornecer informações verdadeiras, completas e atualizadas, sendo responsável pela veracidade dos dados informados.
Cada usuário é responsável pela segurança de sua conta e pela manutenção do sigilo de suas credenciais de acesso.
Caso identifique qualquer atividade suspeita ou acesso não autorizado à sua conta, deverá comunicar o responsável pela plataforma.

# 3. Utilização da plataforma
O site disponibiliza funcionalidades destinadas a facilitar a divulgação, a localização e a solicitação de itens para doação.
Os usuários poderão utilizar a plataforma para:
- Consultar roupas, objetos e outros itens disponibilizados para doação;
- Publicar itens que desejam doar;
- Demonstrar interesse em receber itens anunciados;
- Entrar em contato com outros usuários interessados em realizar uma doação;
- Consultar informações relacionadas às oportunidades de doação.
A utilização da plataforma deverá ocorrer exclusivamente para finalidades legítimas, respeitando o propósito social do projeto.

# 4. Regras para publicação de doações
Os usuários que disponibilizarem itens para doação deverão respeitar as seguintes condições:
- Publicar informações verdadeiras sobre os produtos;
- Informar corretamente o estado de conservação dos itens;
- Utilizar fotografias que correspondam aos produtos anunciados;
- Não publicar itens proibidos por lei;
- Não utilizar a plataforma para comercializar produtos, salvo se houver autorização expressa do responsável pelo projeto;
- Não publicar conteúdos ofensivos, discriminatórios ou fraudulentos.
Os itens anunciados deverão estar em condições adequadas de utilização, considerando sua categoria e finalidade.
A plataforma poderá solicitar a correção ou remover publicações que violem estas regras.

# 5. Solicitação e recebimento de doações
Os usuários interessados em receber determinado item poderão demonstrar interesse por meio das funcionalidades disponibilizadas no site.
A manifestação de interesse não garante o recebimento do produto, uma vez que a realização da doação depende da disponibilidade e da decisão do doador.
A escolha do beneficiário, bem como as condições de entrega ou retirada dos itens, deverá ser combinada diretamente entre os usuários envolvidos.
A plataforma atua como intermediadora na aproximação entre doadores e interessados, não garantindo que todas as solicitações sejam atendidas.

# 6. Comunicação entre usuários
A plataforma permite que os usuários estabeleçam contato por meio de telefone ou WhatsApp para combinar detalhes relacionados às doações.
Ao utilizar esses meios de comunicação, os participantes comprometem-se a manter uma conduta respeitosa e adequada.
Não será permitido:
- Utilizar os contatos de outros usuários para enviar mensagens abusivas ou indesejadas;
- Compartilhar informações pessoais de terceiros sem autorização ou justificativa legítima;
- Praticar ameaças, assédio ou discriminação;
- Utilizar os contatos obtidos na plataforma para finalidades fraudulentas ou incompatíveis com o projeto.
Os usuários devem tomar precauções ao combinar encontros e entregas, priorizando locais seguros e evitando compartilhar informações pessoais desnecessárias.

# 7. Responsabilidades dos usuários
Cada usuário é responsável pelas informações, publicações e comunicações realizadas por meio de sua conta.
São responsabilidades dos participantes:
- Respeitar os demais usuários;
- Fornecer informações verdadeiras;
- Cumprir os acordos estabelecidos com outros participantes;
- Utilizar a plataforma de maneira ética e responsável;
- Respeitar os direitos de terceiros;
- Não utilizar o sistema para atividades ilegais ou fraudulentas.
Os usuários também devem respeitar a finalidade solidária da plataforma, evitando comportamentos que prejudiquem a comunidade.

# 8. Responsabilidades da plataforma
O **{nome}** tem como finalidade facilitar o contato entre pessoas interessadas em doar e receber itens.
A plataforma compromete-se a buscar o funcionamento adequado de seus recursos, adotando medidas razoáveis para manter a disponibilidade e a segurança do sistema.
Entretanto, considerando que as doações são realizadas diretamente entre os usuários, a plataforma não garante:
- A disponibilidade permanente de todos os serviços;
- Que todos os itens anunciados estejam disponíveis no momento da solicitação;
- Que todas as solicitações resultem em doações;
- A qualidade, o estado ou a adequação dos itens oferecidos;
- O cumprimento dos acordos realizados diretamente entre os participantes.
A plataforma não participa diretamente da negociação, entrega ou retirada dos itens, salvo quando houver funcionalidade específica que estabeleça essa participação.

# 9. Condutas proibidas
É expressamente proibida a utilização da plataforma para:
- Criar contas com informações falsas ou de terceiros;
- Publicar anúncios fraudulentos;
- Divulgar produtos ilícitos ou proibidos;
- Praticar golpes ou tentar obter vantagens indevidas;
- Assediar, ameaçar ou discriminar outros usuários;
- Comprometer o funcionamento ou a segurança do sistema;
- Acessar informações ou contas de outros usuários sem autorização;
- Utilizar a plataforma para finalidades diferentes daquelas propostas pelo projeto, de maneira ilegal ou abusiva.
O descumprimento dessas regras poderá resultar em medidas administrativas, incluindo a remoção de publicações e a suspensão ou exclusão de contas, observadas as circunstâncias e os direitos dos envolvidos.

# 10. Suspensão e encerramento de contas
A plataforma poderá restringir, suspender ou encerrar contas de usuários que descumpram estes Termos de Uso ou utilizem o sistema de maneira inadequada.
Sempre que possível, o usuário será informado sobre o motivo da medida adotada.
O usuário também poderá solicitar o encerramento de sua conta por meio dos canais de contato disponibilizados pela plataforma.
O encerramento da conta não implica necessariamente a eliminação imediata de todos os dados pessoais, uma vez que determinadas informações poderão ser conservadas nas hipóteses permitidas ou exigidas pela legislação.

# 11. Propriedade intelectual
Os elementos que compõem a plataforma, incluindo sua identidade visual, estrutura, textos, logotipo, design e demais conteúdos próprios, são protegidos pelas normas aplicáveis de propriedade intelectual.
Não é permitido reproduzir, modificar ou utilizar esses elementos sem autorização do responsável, salvo nas hipóteses permitidas pela legislação.
Os usuários continuam responsáveis pelos conteúdos e fotografias que publicarem, devendo possuir autorização ou os direitos necessários para sua utilização.

# 12. Alterações nos Termos de Uso
Estes Termos de Uso poderão ser atualizados periodicamente para acompanhar mudanças nas funcionalidades, nos serviços oferecidos ou na legislação aplicável.
As alterações serão disponibilizadas nesta página, acompanhadas da respectiva data de atualização.
Quando as mudanças forem relevantes, os usuários deverão ser informados de maneira adequada.

# 13. Disposições gerais
A utilização da plataforma implica o compromisso dos usuários de respeitar as condições estabelecidas neste documento.
Caso alguma disposição destes Termos de Uso seja considerada inválida ou inaplicável, as demais condições permanecerão em vigor, na medida permitida pela legislação.
Eventuais situações não previstas neste documento serão avaliadas pelo responsável pela plataforma, respeitando a legislação brasileira aplicável.

# 14. Legislação aplicável e contato
Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, especialmente pelas disposições aplicáveis do Código Civil, do Código de Defesa do Consumidor, quando pertinente, e da Lei Geral de Proteção de Dados Pessoais.
Em caso de dúvidas, sugestões ou solicitações relacionadas à utilização da plataforma, o usuário poderá entrar em contato por meio dos seguintes canais:
**Responsável pela plataforma:** {responsavel}
**E-mail:** {email}
**Site:** {site}
**{nome} — Solidariedade que conecta pessoas.**
`
  },

  privacidade: {
    titulo: 'Política de Privacidade e Proteção de Dados',
    aceite: 'Li e concordo com a Política de Privacidade.',
    texto: `
# 1. Apresentação
Esta Política de Privacidade estabelece como o **{nome}** coleta, utiliza, armazena e protege as informações de seus usuários.
Nossa plataforma tem como objetivo conectar pessoas interessadas em doar roupas, objetos e outros itens àquelas que necessitam recebê-los, promovendo a solidariedade e contribuindo para o desenvolvimento da comunidade local.
Além de facilitar a realização de doações, buscamos aprimorar continuamente nossos serviços. Para isso, informações relacionadas à utilização da plataforma e avaliações enviadas pelos usuários poderão ser utilizadas para identificar oportunidades de melhoria e tornar o site mais eficiente, acessível e seguro.
O tratamento de dados pessoais será realizado em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).

# 2. Dados coletados
Para possibilitar o funcionamento da plataforma, poderemos coletar as seguintes informações:
## 2.1. Dados cadastrais:
- Nome completo;
- CPF;
- Endereço residencial completo;
- Cidade e bairro;
- Endereço de e-mail;
- Número de telefone;
- Senha de acesso.
## 2.2. Dados relacionados às doações:
- Descrição dos itens disponibilizados;
- Categoria e estado de conservação dos produtos;
- Fotografias dos itens anunciados;
- Informações sobre disponibilidade;
- Informações relacionadas às solicitações de doação.
## 2.3. Dados de utilização e avaliações:
Também poderão ser coletadas informações relacionadas à utilização do site, incluindo:
- Avaliações e comentários enviados pelos usuários;
- Opiniões e sugestões sobre os serviços oferecidos;
- Registros de utilização das funcionalidades;
- Informações técnicas de acesso, quando aplicável.

# 3. Finalidade da coleta e utilização das informações
As informações coletadas serão utilizadas para finalidades relacionadas ao funcionamento, à manutenção e ao aprimoramento da plataforma.
Entre essas finalidades estão:
- Permitir a criação, identificação e gerenciamento das contas;
- Realizar a autenticação e o controle de acesso;
- Facilitar a publicação e a visualização de itens disponíveis para doação;
- Conectar doadores e pessoas interessadas em receber os produtos;
- Viabilizar a comunicação entre os participantes;
- Organizar e acompanhar as solicitações de doação;
- Identificar possíveis falhas e dificuldades durante a utilização do site;
- Analisar avaliações, comentários e sugestões enviados pelos usuários;
- Identificar oportunidades de melhoria na interface, nas funcionalidades e na experiência de navegação;
- Desenvolver atualizações e implementar melhorias nos serviços;
- Aprimorar a segurança, a eficiência e a acessibilidade da plataforma.
Dessa forma, os dados coletados e as avaliações enviadas pelos usuários também possuem a finalidade de contribuir para o desenvolvimento e a melhoria contínua do site.
Sempre que possível, as análises de desempenho e satisfação serão realizadas de maneira agregada ou anonimizada, evitando a identificação direta dos usuários.

# 4. Cadastro, login e segurança das contas
A plataforma disponibiliza funcionalidades de cadastro e login para permitir o acesso aos serviços oferecidos.
Durante a criação da conta, poderão ser solicitados dados de identificação e contato, como nome completo, CPF, endereço, cidade, bairro, e-mail e telefone.
As senhas deverão ser protegidas por mecanismos adequados de segurança, como técnicas de hash seguro, evitando seu armazenamento em formato de texto simples.
Os usuários são responsáveis por manter suas credenciais de acesso em sigilo e evitar compartilhá-las com terceiros.

# 5. Comunicação entre usuários
A plataforma permite que doadores e beneficiários estabeleçam contato por telefone ou WhatsApp para combinar detalhes relacionados às doações.
O compartilhamento do número de telefone poderá ocorrer quando necessário para viabilizar a comunicação entre os participantes, de maneira transparente e de acordo com as condições informadas aos usuários.
Informações como CPF e endereço residencial completo não deverão ser disponibilizadas publicamente ou compartilhadas automaticamente com outros participantes.
Os usuários devem evitar compartilhar informações pessoais desnecessárias durante as conversas e combinações de entrega.

# 6. Avaliações, comentários e sugestões
A plataforma poderá disponibilizar recursos para que os usuários avaliem sua experiência e enviem comentários, opiniões e sugestões.
Essas contribuições serão utilizadas principalmente para:
- Avaliar a satisfação dos usuários;
- Identificar problemas e dificuldades na utilização do site;
- Compreender as necessidades da comunidade;
- Melhorar as funcionalidades existentes;
- Orientar o desenvolvimento de novos recursos;
- Aprimorar a qualidade geral dos serviços oferecidos.
As avaliações poderão ser analisadas para identificar padrões de utilização e oportunidades de melhoria.
As informações pessoais eventualmente presentes nos comentários serão tratadas com os cuidados necessários, evitando sua exposição indevida.

# 7. Compartilhamento de informações
Os dados pessoais coletados não serão comercializados.
O compartilhamento de informações poderá ocorrer quando necessário para:
- Viabilizar a comunicação entre doadores e beneficiários;
- Garantir o funcionamento dos serviços tecnológicos utilizados pela plataforma;
- Realizar atividades de manutenção e segurança;
- Cumprir obrigações legais ou determinações de autoridades competentes.
As avaliações e sugestões poderão ser utilizadas internamente para aprimorar o site. Sua divulgação pública, quando realizada, deverá observar a privacidade dos usuários e evitar a exposição desnecessária de informações pessoais.

# 8. Armazenamento e proteção dos dados
As informações fornecidas pelos usuários serão armazenadas em banco de dados próprio, utilizado para gerenciar as contas e possibilitar o funcionamento da plataforma.
O acesso às informações deverá ser restrito às pessoas autorizadas e aos recursos necessários para a administração do sistema.
Serão adotadas medidas técnicas e administrativas de segurança para reduzir os riscos de acessos não autorizados, perdas, alterações, destruição ou divulgação indevida de dados pessoais.
Os dados serão conservados pelo período necessário para cumprir suas finalidades, respeitando as obrigações legais e regulamentares aplicáveis.

# 9. Direitos dos usuários
Em conformidade com a LGPD, os usuários possuem direitos relacionados ao tratamento de seus dados pessoais, incluindo:
- Confirmar a existência de tratamento de dados;
- Solicitar acesso às informações armazenadas;
- Solicitar a correção de dados incompletos, incorretos ou desatualizados;
- Solicitar anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a legislação;
- Obter informações sobre o compartilhamento de seus dados;
- Solicitar a portabilidade, observadas as condições legais;
- Revogar o consentimento, quando essa for a base legal utilizada;
- Solicitar a eliminação de dados tratados com base no consentimento, respeitadas as exceções legais.
As solicitações poderão ser realizadas pelo canal de contato disponibilizado pela plataforma.

# 10. Cookies e tecnologias de navegação
A plataforma poderá utilizar cookies e tecnologias semelhantes para manter sessões de acesso, permitir o funcionamento adequado do site e melhorar a experiência de navegação.
Quando utilizados cookies não essenciais ou ferramentas de análise, serão observadas as exigências legais aplicáveis, inclusive quanto à transparência e ao consentimento, quando necessário.

# 11. Alterações nesta Política de Privacidade
Esta Política de Privacidade poderá ser atualizada periodicamente para acompanhar mudanças nas funcionalidades da plataforma, nas práticas de tratamento de dados ou na legislação aplicável.
As versões atualizadas serão disponibilizadas nesta página, acompanhadas da respectiva data de revisão.

# 12. Contato
Em caso de dúvidas, solicitações ou esclarecimentos relacionados à privacidade e ao tratamento de dados pessoais, os usuários poderão entrar em contato por meio dos seguintes canais:
**Responsável pela plataforma:** {responsavel}
**E-mail:** {email}
**Site:** {site}
Nosso compromisso é promover um ambiente digital seguro, transparente e solidário, utilizando as informações recebidas de maneira responsável e buscando constantemente aprimorar os serviços oferecidos à comunidade.
**{nome} — Solidariedade que conecta pessoas.**
`
  }
};

// Converte o texto simples acima em HTML
function textoParaHtml(texto) {
  const inline = s => s
    .replace(/\{(\w+)\}/g, (_, k) => OIKOS_INFO[k] ?? '')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  let html = '', lista = false;
  for (const bruta of texto.trim().split('\n')) {
    const l = bruta.trim();
    const item = l.startsWith('- ');
    if (lista && !item) { html += '</ul>'; lista = false; }
    if (!l) continue;
    if (item) {
      if (!lista) { html += '<ul class="list-disc pl-6 space-y-1">'; lista = true; }
      html += `<li>${inline(l.slice(2))}</li>`;
    }
    else if (l.startsWith('## ')) html += `<h4 class="font-semibold pt-2">${inline(l.slice(3))}</h4>`;
    else if (l.startsWith('# ')) html += `<h3 class="font-titulo text-xl pt-4">${inline(l.slice(2))}</h3>`;
    else html += `<p>${inline(l)}</p>`;
  }
  return lista ? html + '</ul>' : html;
}

// 3) Janelas e avisos
// Protótipo sem servidor: guardamos apenas um "sim/não" de cadastro concluído.
const Oikos = {
  aceites: {}, // { termos: true, privacidade: true } — vale até recarregar a página

  cadastrado() { try { return localStorage.getItem('oikos-cadastro') === 'sim'; } catch (e) { return false; } },
  concluirCadastro() { try { localStorage.setItem('oikos-cadastro', 'sim'); } catch (e) {} },

  modal(html) {
    const d = document.createElement('dialog');
    d.innerHTML = `<div class="relative"><button data-fechar aria-label="Fechar"
      class="absolute -top-2 -right-2 z-10 w-9 h-9 rounded-full bg-[#4B0A9E] text-white text-xl font-bold">✕</button>
      <div class="rolagem">${html}</div></div>`;
    document.body.appendChild(d);
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-fechar]')) d.close(); });
    d.addEventListener('close', () => d.remove());
    d.showModal();
    return d;
  },

  // Abre Termos de Uso ou Política de Privacidade; a caixa de aceite surge ao chegar no fim do texto
  documento(chave, botao) {
    const doc = DOCS[chave];
    const d = this.modal(`<div class="max-w-2xl mx-auto bg-creme border border-contorno rounded-2xl shadow-carta text-roxo font-corpo">
      <div class="px-6 pt-6 pb-3">
        <h2 class="font-titulo text-2xl md:text-3xl leading-tight">${doc.titulo}</h2>
        <p class="text-xs mt-1 opacity-70">Última atualização: ${OIKOS_INFO.data}</p>
      </div>
      <div data-texto tabindex="0" class="px-6 py-4 max-h-[50vh] overflow-y-auto border-y border-contorno/30 text-sm leading-relaxed space-y-3">${textoParaHtml(doc.texto)}</div>
      <div class="px-6 py-4 min-h-[96px] flex items-center">
        <p data-dica class="text-sm w-full text-center">↓ Role até o final do texto para poder confirmar.</p>
        <div data-confirma class="hidden w-full">
          <div class="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
            <label class="flex items-center gap-3 text-sm font-semibold cursor-pointer">
              <input data-marca type="checkbox" class="w-5 h-5 accent-roxo cursor-pointer">
              <span>${doc.aceite}</span>
            </label>
            <button data-ok type="button" disabled
              class="bg-limao border border-contorno rounded-full shadow-carta px-6 py-2 font-semibold text-roxo disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed">Confirmar</button>
          </div>
        </div>
      </div>
    </div>`);

    const texto = d.querySelector('[data-texto]'), dica = d.querySelector('[data-dica]'),
          caixa = d.querySelector('[data-confirma]'), marca = d.querySelector('[data-marca]'),
          ok = d.querySelector('[data-ok]');

    const liberar = () => { dica.classList.add('hidden'); caixa.classList.remove('hidden'); };
    const noFim = () => texto.scrollTop + texto.clientHeight >= texto.scrollHeight - 8;
    const checar = () => { if (noFim()) { liberar(); texto.removeEventListener('scroll', checar); } };

    texto.addEventListener('scroll', checar);
    checar(); // caso o texto caiba inteiro sem rolagem

    if (this.aceites[chave]) { liberar(); marca.checked = true; ok.disabled = false; }

    marca.addEventListener('change', () => { ok.disabled = !marca.checked; });
    ok.addEventListener('click', () => {
      this.aceites[chave] = true;
      if (botao && !botao.dataset.ok) { botao.dataset.ok = '1'; botao.append(' ✓'); }
      d.close();
    });
  },

  aviso(feliz, linhas, rotulo, destino) {
    const rosto = feliz
      ? '<path d="M30 40q8-10 16 0M64 40q8-10 16 0"/><path fill="currentColor" d="M28 60h54q-4 28-27 28T28 60z"/>'
      : '<path d="M28 46q9 8 18 0M62 46q9 8 18 0M38 80q17-16 34 0M91 12q-22 30 0 30t0-30z"/>';
    this.modal(`<div class="max-w-xl mx-auto pb-8">
      <div class="bg-creme border border-contorno rounded-2xl shadow-carta px-6 pt-8 pb-14 text-center text-roxo">
        <svg viewBox="0 0 112 112" class="w-32 mx-auto" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><circle cx="55" cy="56" r="50"/>${rosto}</svg>
        <div class="mt-6 font-titulo text-xl md:text-2xl leading-relaxed">${linhas.map(l => `<p>${l}</p>`).join('')}</div>
      </div>
      <a href="${destino}" class="block w-72 max-w-full mx-auto -mt-6 relative text-center bg-limao border border-contorno rounded-full shadow-carta py-3 text-lg font-semibold text-roxo">${rotulo} ↗</a>
    </div>`);
  }
};

// Roda depois que a página carrega
document.addEventListener('DOMContentLoaded', () => {
  // Menu do celular
  const botao = document.getElementById('abrir-menu'), movel = document.getElementById('menu-movel');
  botao.addEventListener('click', () => {
    const abriu = movel.classList.toggle('hidden') === false;
    movel.classList.toggle('flex', abriu);
    botao.setAttribute('aria-expanded', abriu);
  });

  // Desta página

    const $ = id => document.getElementById(id);
    const diz = t => $('status').textContent = t;
    $('enviar').onclick = () => { if ($('telefone').reportValidity()) diz('Demonstração: nenhum SMS é enviado. Digite 6 números quaisquer.'); };
    $('verificar').onclick = () => { if ($('codigo').reportValidity()) diz('Código aceito (demonstração).'); };
    $('cadastro').onsubmit = e => {
      e.preventDefault(); Oikos.concluirCadastro(); e.target.reset(); diz('');
      Oikos.aviso(true, ['TUDO CERTO!', 'Seu cadastro foi concluído!'], 'Explorar doações', '../doações/index.html');
    };

    // Botões amarelos: o data-doc diz qual documento abrir (qualquer texto com "privacidade" abre a política)
    document.querySelectorAll('[data-doc]').forEach(b => b.onclick = () =>
      Oikos.documento(/privacidade/i.test(b.dataset.doc) ? 'privacidade' : 'termos', b));
});
