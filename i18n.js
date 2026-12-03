// PT / EN. English is written in the HTML; Portuguese replaces it when chosen.
// The choice is saved; first visits follow the browser language.
(() => {
  const stored = localStorage.getItem('lang');
  const lang = stored === 'pt' || stored === 'en' ? stored : (navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  const pt = {
    title: 'Dinamite Studio — Portfólio do Pedro',
    description: 'Pedro, também conhecido como Pelucio. Designer e ilustrador com três anos de experiência criando logos, mascotes, identidades visuais e estampas de camiseta. Dinamite Studio.',
    skip: 'Pular para o conteúdo',
    navProjects: 'Projetos', navAbout: 'Sobre', navFeedbacks: 'Depoimentos', navContact: 'Contato',
    projects: 'Projetos',
    tagline: 'Logos, mascotes e identidades visuais para marcas, bandas e eventos.',
    cta: 'Fale comigo',
    servicesLabel: 'Serviços',
    svcLogo: 'Logo', svcIdentity: 'Identidade visual', svcMascot: 'Mascote', svcLettering: 'Lettering', svcShirts: 'Estampas',
    hello: 'Oi, eu sou o Pedro!',
    bio1: 'Também conhecido como Pelucio, trabalho como designer e ilustrador há três anos, criando logos, mascotes, identidades visuais e estampas de camiseta para marcas, bandas e eventos.',
    bio2: 'Gosto de dar personalidade própria a cada ideia. Todo projeto começa entendendo o que você tem em mente e, depois, encontrando o estilo certo para dar vida a ela. De personagens expressivos a um logo simples, crio cada peça do zero e mantenho você por dentro do processo.',
    together: 'Bora criar algo juntos',
    feedbacks: 'Depoimentos',
    talk: 'Vamos conversar?',
    talk1: 'Tem um projeto em mente? Me conta sua ideia e do que você precisa.',
    talk2: 'Para novos trabalhos e novidades do estúdio, me acompanhe nas redes sociais.',
    contact: 'Contato',
    formIntro: 'Me conta sobre o seu projeto ou mande um e-mail direto.',
    name: 'nome', email: 'e-mail', message: 'mensagem',
    messagePlaceholder: 'Sua ideia, prazo e tudo o que eu devo saber…',
    send: 'ENVIAR MENSAGEM', sending: 'ENVIANDO…',
    formNote: 'Envie sua mensagem direto por este formulário.',
    backToTop: 'Voltar ao topo',
    tools: 'Ferramentas de design',
    socials: 'Redes sociais',
    // Carousels
    previous: 'Anterior', next: 'Próximo', choose: 'Escolha um item',
    goTo: 'Ir para {n}: {title}', of: '{n} de {total}: {title}',
    nextProject: 'Próximo: {title}', enlarge: 'Ampliar arte: {title}', close: 'Fechar ×',
    artwork: 'arte', comingSoon: 'Em breve',
    fullTestimonial: 'Depoimento completo do cliente',
    // Contact form messages
    'Open the website through its local preview or hosting address to send a message.': 'Abra o site pelo endereço da hospedagem para enviar uma mensagem.',
    'Please enter your name, email and message.': 'Preencha seu nome, e-mail e mensagem.',
    'Sending your message…': 'Enviando sua mensagem…',
    'Message sent! Thank you for getting in touch.': 'Mensagem enviada! Obrigado pelo contato.',
    'Your message is saved here.': 'Sua mensagem continua salva aqui.',
    'The service took too long to respond. Delivery could not be confirmed. Your message is saved here; please try again or use the email above.': 'O serviço demorou demais para responder e não foi possível confirmar o envio. Sua mensagem continua salva aqui; tente de novo ou use o e-mail acima.',
    'The connection could not be completed. Your message is saved here. Check your connection and try again.': 'Não foi possível concluir a conexão. Sua mensagem continua salva aqui. Verifique sua internet e tente de novo.'
  };
  const en = {
    previous: 'Previous', next: 'Next', choose: 'Choose an item',
    goTo: 'Go to {n}: {title}', of: '{n} of {total}: {title}',
    nextProject: 'Next: {title}', enlarge: 'Enlarge artwork: {title}', close: 'Close ×',
    artwork: 'artwork', comingSoon: 'Coming soon', sending: 'SENDING…',
    fullTestimonial: 'Full client testimonial'
  };
  // t('key', {vars}) returns the text in the current language; unknown keys return the key itself.
  window.t = (key, vars = {}) => {
    const text = (lang === 'pt' ? pt[key] : undefined) ?? en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');
  };
  window.siteLang = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  if (lang === 'pt') {
    document.title = pt.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pt.description);
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = pt[el.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = pt[el.dataset.i18nPlaceholder]; });
    document.querySelectorAll('[data-i18n-label]').forEach(el => { el.setAttribute('aria-label', pt[el.dataset.i18nLabel]); });
  }

  // Switching reloads the page so the carousels are rebuilt in the new language.
  const toggle = document.querySelector('.lang-toggle');
  if (toggle) {
    toggle.querySelectorAll('[data-lang]').forEach(option => {
      option.setAttribute('aria-pressed', String(option.dataset.lang === lang));
      option.addEventListener('click', () => {
        if (option.dataset.lang === lang) return;
        localStorage.setItem('lang', option.dataset.lang);
        location.reload();
      });
    });
  }
})();
