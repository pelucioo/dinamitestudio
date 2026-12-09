// PT / EN. English is written in the HTML; Portuguese replaces it when chosen.
// The site opens in English for everyone; Portuguese only when the visitor picks PT (the choice is saved).
(() => {
  const lang = localStorage.getItem('lang') === 'pt' ? 'pt' : 'en';
  const pt = {
    title: 'Dinamite Studio · Portfólio do Pedro',
    description: 'Sou o Pedro, o Pelucio, designer e ilustrador. Há três anos desenho logos, mascotes, identidades visuais e estampas de camiseta. Dinamite Studio.',
    skip: 'Pular para o conteúdo',
    navProjects: 'Projetos', navAbout: 'Sobre', navFeedbacks: 'Depoimentos', navContact: 'Contato',
    projects: 'Projetos',
    tagline: 'Desenho logos, mascotes e identidades visuais para marcas, bandas e eventos.',
    cta: 'Fale comigo',
    servicesLabel: 'Serviços',
    svcLogo: 'Logo', svcIdentity: 'Identidade visual', svcMascot: 'Mascote', svcLettering: 'Lettering', svcShirts: 'Estampas',
    hello: 'Oi, eu sou o Pedro!',
    bio1: 'Muita gente me conhece como Pelucio. Há três anos desenho logos, mascotes, identidades visuais e estampas de camiseta para marcas, bandas e eventos.',
    bio2: 'Gosto quando uma marca tem cara e personalidade. Começo ouvindo o que você tem em mente e depois procuro o estilo que combina com a ideia. Seja um personagem completo ou um logo simples, desenho tudo do zero e te mostro o andamento em cada etapa.',
    together: 'Bora criar algo juntos',
    feedbacks: 'Depoimentos',
    talk: 'Vamos conversar?',
    talk1: 'Tem um projeto em mente? Me conta a ideia e o que você precisa.',
    talk2: 'Também posto trabalhos novos nas redes.',
    contact: 'Contato',
    formIntro: 'Me conta do seu projeto por aqui ou manda um e-mail.',
    name: 'nome', email: 'e-mail', message: 'mensagem',
    messagePlaceholder: 'Sua ideia, prazo e tudo o que eu devo saber…',
    send: 'ENVIAR MENSAGEM', sending: 'ENVIANDO…',
    formNote: 'Sua mensagem chega direto no meu e-mail.',
    backToTop: 'Voltar ao topo',
    tools: 'Ferramentas de design',
    socials: 'Redes sociais',
    viewProject: 'Ver projeto completo',
    pierreCoverMeta: 'DJ Pierre · Ao vivo', pierreCoverTitle: 'A identidade, ao vivo no palco.',
    // DJ Pierre project page (text from the original presentation)
    pierreTitle: 'DJ Pierre · Identidade visual · Dinamite Studio',
    pierreDescription: 'Identidade visual do DJ Pierre pelo Dinamite Studio: lettering cromado, mascote mágico e a arte da camiseta, do primeiro esboço ao palco.',
    pjBack: 'Todos os projetos', pjKind: 'Identidade visual', pjScope: 'Lettering, mascote e camiseta',
    pjHeroTitle: 'Um mago para um DJ.',
    pjHeroText: 'A identidade que criei para o Pierre, do primeiro rascunho até o painel atrás dele no palco.',
    pjConceptLabel: 'Conceito', pjConceptTitle: 'O mago comanda o show.',
    pjConcept1: 'Tudo parte do personagem: um sorriso malandro, as mãos em movimento e uma bola de cristal.',
    pjConcept2: 'As letras pontiagudas e o cromado reforçam isso. O fundo preto deixa as cores gritarem.',
    pjProcessLabel: 'Processo de desenho', pjProcessTitle: 'Começa no rascunho.',
    pjProcessText: 'Primeiro rabisquei solto, depois fui para uma pose de frente, com o sorriso e as mãos bem no meio.',
    pjSketch1: '01 / Rascunho solto', pjSketch2: '02 / Pose de frente',
    pjCharacterLabel: 'Personagem', pjCharacterTitle: 'Traço limpo, depois cor.',
    pjCharacterText: 'Com a pose resolvida, limpei o traço e coloquei cor. As mãos emolduram a bola de cristal, bem no centro do desenho.',
    pjLine: 'Traço final', pjColor: 'Versão colorida para a camiseta',
    pjLetteringTitle: 'Um nome, dois acabamentos.',
    pjLetteringText: 'Desenhei o lettering Pierre O Bom à mão. Ele tem uma versão cromada para as telas e uma chapada para imprimir na camiseta.',
    pjChrome: 'Cromado', pjFlat: 'Cor chapada',
    pjPaletteLabel: 'Cores da estampa', pjPaletteTitle: 'Cinco cores, nada mais.',
    pjPaletteText: 'A estampa usa só essas: azul profundo, magenta, coral e rosa-claro, tudo sobre o preto.',
    pjBlack: 'Preto', pjBlue: 'Azul', pjPink: 'Rosa-claro', pjCoral: 'Coral',
    pjLightLabel: 'Luz e sombra', pjLightTitle: 'Iluminado pela bola de cristal.',
    pjLightText: 'Na peça digital, acrescentei luz e sombra como se o brilho viesse da própria bola.',
    pjShirtLabel: 'Arte da camiseta', pjShirtTitle: 'Pronto para imprimir.',
    pjShirtText: 'Lettering em cima, mago e bola de cristal embaixo. A versão chapada mantém todos os traços e o sorriso do desenho original.',
    pjApplyLabel: 'Aplicação na camiseta', pjApplyTitle: 'Frente e costas.',
    pjApplyText: 'Lettering pequeno no peito, a arte completa nas costas.',
    pjStageLabel: 'No palco', pjStageTitle: 'No painel do palco.',
    pjStageText: 'E foi aqui que tudo foi parar: no painel atrás do Pierre enquanto ele toca.',
    pjEndTitle: 'Quer algo assim?',
    pjMore: 'Ver mais projetos', pjFooter: 'Identidade visual / DJ Pierre',
    toCarousel: 'Dinamite Studio: voltar ao carrossel de projetos',
    // All-projects page
    projectsTitle: 'Projetos · Dinamite Studio',
    projectsDescription: 'Todos os projetos do Dinamite Studio: logos, mascotes, lettering, flash tattoo e identidades visuais para marcas, bandas e eventos.',
    indexKicker: 'Trabalhos selecionados', inCarousel: 'Ver no carrossel', fullProject: 'Projeto completo',
    dNuhnik: 'Três logos para um nome: lettering, monograma e símbolo.',
    dCitta: 'Estudo de rebranding retrô para uma pizzaria, com um pizzaiolo de mascote.',
    dTiger: 'Logo de banda que foi parar no banner do palco.',
    dFlash: 'Estudo de flash old school, desenhado à mão livre no digital.',
    dPierre: 'Um mago de mascote, lettering cromado e camiseta para um DJ.',
    dCamel: 'Identidade conceitual para um restaurante árabe.',
    dRcs: 'Um experimento meu: monograma e coleção de camisetas.',
    // Camel Club project page (text from the original presentation)
    camelTitle: 'Camel Club · Branding · Dinamite Studio',
    camelDescription: 'Camel Club Dunas Bar: estudo conceitual de branding do Dinamite Studio para um restaurante de comida árabe. Mascote, assinatura, padrão gráfico e aplicações.',
    ccKind: 'Branding', ccHeroText: 'Estudo conceitual de marca para um restaurante árabe.',
    ccProjectLabel: 'O projeto', ccProjectTitle: 'Um camelo com atitude.',
    ccProjectLead: 'Camel Club é um estudo conceitual: uma identidade visual completa para um restaurante árabe.',
    ccProjectText: 'Um mascote com personalidade, um nome pesado e só duas cores. A ideia era um lugar descontraído, fácil de reconhecer do outro lado da rua.',
    ccScopeLabel: 'Escopo', ccScope: 'Identidade visual · Mascote · Padrão · Mockups',
    ccMascotLabel: 'O mascote', ccMascotTitle: 'O rosto do clube.',
    ccMascotText: 'Traço arredondado, olhar preguiçoso e um topete. O camelo funciona sozinho ou dentro do selo redondo.',
    ccSignLabel: 'Sistema de assinaturas', ccSignTitle: 'Vermelho no branco, branco no vermelho.',
    ccOnWhite: 'Vermelho sobre branco', ccOnRed: 'Branco sobre vermelho',
    ccColorLabel: 'Cor e tipografia', ccColorTitle: 'Duas cores, uma fonte.',
    ccColorText: 'Vermelho e branco fazem todo o trabalho, e a Eagle Bold dá peso ao nome.',
    ccRed: 'Vermelho', ccWhite: 'Branco', ccTypeBrand: 'Marca: Eagle Bold', ccTypeDeck: 'Apresentação: Eagle + Anonymous Pro',
    ccPatternLabel: 'Padrão gráfico', ccPatternTitle: 'Selo, nome, repete.',
    ccPatternText: 'O selo e o nome se revezam num padrão para papel de embrulho e embalagens.',
    ccPaper: 'Papel de embrulho', ccBag: 'Sacola para viagem',
    ccSpaceLabel: 'Na rua', ccSpaceTitle: 'Do balcão à esquina.',
    ccSpaceText: 'Um mockup da fachada, para ver a marca onde ela de fato viveria.',
    ccEndKicker: 'Estudo conceitual · Identidade e ilustração', ccCredit: 'Estudo conceitual por Pedro Lucas / Pelucio',
    ccFooter: 'Branding / Camel Club',
    // Citta Della project page (text from the original presentation)
    cittaTitle: 'Citta Della Pizzaria · Rebranding · Dinamite Studio',
    cittaDescription: 'Citta Della Pizzaria: estudo de rebranding retrô do Dinamite Studio. Pizzaiolo, letras volumosas, quadriculado e aplicações à mesa.',
    cdKind: 'Estudo de rebranding', cdHeroTitle: 'Para todos os momentos.', cdHeroText: 'Identidade, direção de arte e mockups',
    cdConceptLabel: 'A ideia', cdConceptTitle: 'Uma fatia de nostalgia.',
    cdConcept1: 'Um estudo de rebranding que fiz por conta própria para a Pizzaria Cittadella, levando a marca para um visual retrô: acolhedor, divertido e cheio de personalidade.',
    cdConcept2: 'O pizzaiolo, as letras gordinhas e o quadriculado foram pensados para aquela noite de pizza com os amigos.',
    cdScopeLabel: 'Projeto conceitual', cdScope: 'Não foi encomendado. É uma proposta independente.',
    cdEvoLabel: 'Antes e depois', cdEvoTitle: 'Mesmo pizzaiolo, cara nova.',
    cdBefore: 'Antes', cdAfter: 'Minha proposta',
    cdEvoText: 'Mantive o que o público já conhecia, o pizzaiolo e o azul com vermelho, e reorganizei tudo num logo com mais presença.',
    cdCharLabel: 'O pizzaiolo', cdCharTitle: 'Um rosto que fica na cabeça.',
    cdCharText: 'Sorrisão, uma piscadinha e um bigode enorme. Ele funciona junto do nome ou sozinho, num adesivo ou numa caixa de pizza.',
    cdSignLabel: 'Assinaturas', cdSignTitle: 'Grande, médio e pequeno.',
    cdSignText: 'Logo completo, versão curta e o pizzaiolo sozinho, para a marca caber numa placa, num copo ou num ícone de app.',
    cdColorLabel: 'Cores e tipografia', cdColorTitle: 'Cores que dão fome.',
    cdBlue: 'Azul', cdRed: 'Vermelho', cdWhite: 'Branco',
    cdCooper: 'Letras redondas e pesadas para o logo principal.',
    cdMadang: 'Um “Pizzaria” escrito à mão para aliviar o peso do nome.',
    cdLangLabel: 'Linguagem gráfica', cdLangTitle: 'Quadriculado, TV de tubo e VHS.',
    cdLangText: 'A toalha quadriculada, as cores fortes e as fitas e TVs antigas dão o clima de todas as peças.',
    cdTableLabel: 'Na mesa', cdTableTitle: 'Feita para dividir.',
    cdDetailLabel: 'Os detalhes', cdDetailTitle: 'Do cardápio ao guardanapo.',
    cdRetroLabel: 'Retrô', cdRetroTitle: 'Play no passado. Pizza no presente.',
    cdEndTitle: 'Valeu por ver até aqui!', cdCredit1: 'Cittadella · Estudo de rebranding', cdCredit2: 'Identidade e direção de arte por Pedro Lucas / Pelucio',
    cdDisclaimer: 'Não foi encomendado pela pizzaria. Os mockups mostram como a identidade poderia ficar.',
    cdFooter: 'Rebranding / Citta Della',
    // NuhNik, Tiger Slap, Tattoo Flash and RCS project pages
    nuhnikTitle: 'NuhNik · Logo e lettering · Dinamite Studio',
    nuhnikDescription: 'Identidade NuhNik pelo Dinamite Studio: lettering pontiagudo, monograma de N com raio e um punho segurando o raio.',
    nnKind: 'Logo e lettering', nnHeroTitle: 'Três logos, um nome.', nnHeroText: 'O NuhNik ganhou três versões de logo, cada uma para uma situação: o lettering completo quando tem espaço, o monograma para espaços pequenos e o punho com raio para adesivos, patches e estampas.',
    nnSystemLabel: 'O sistema', nnSystemTitle: 'Três logos, uma carga.',
    nnSystem1: 'A ideia do projeto: um conjunto de três variações de logo, cada uma pensada para uma situação diferente.',
    nnSystem3: 'A escrita lidera quando há espaço para o nome completo. O monograma cabe em espaços pequenos, como foto de perfil e etiquetas. O punho com raio funciona sozinho em adesivos, patches e estampas.',
    nnWordLabel: 'Logo escrita', nnWordTitle: 'O principal.',
    nnWordText: 'Letras pontiagudas desenhadas à mão saindo de uma faísca. O contorno amarelo e branco faz o nome saltar em qualquer fundo escuro.',
    nnSystem2: 'Preto, branco e amarelo deixam cada peça afiada e fácil de reconhecer, na tela ou impressa.',
    nnMonoLabel: 'Monograma', nnMonoTitle: 'Dois Ns, um raio.', nnMonoText: 'A versão compacta. Dois Ns empilhados em 3D, com um raio no meio. Cabe numa foto de perfil.',
    nnOnLight: 'Sobre claro', nnOnDark: 'Sobre escuro',
    nnSymbolLabel: 'Símbolo', nnSymbolTitle: 'Segure o raio.', nnSymbolText: 'A terceira. Um punho segurando o raio, feito para viver sozinho num adesivo, patch ou estampa.',
    nnMockLabel: 'Mockups', nnMockTitle: 'Na rua.', nnMockText: 'Os três logos aplicados num moletom, dois bonés e uma camiseta. Esses mockups foram feitos com IA para mostrar a identidade em uso.',
    nnMockHoodie: 'Moletom: lettering', nnMockCap: 'Boné: monograma', nnMockCord: 'Boné de veludo: símbolo', nnMockTee: 'Camiseta: lettering', nnMockAi: 'Mockups gerados com IA',
    nnEndKicker: 'Lettering, monograma e símbolo', nnCredit: 'Design por Pedro Lucas / Pelucio', nnFooter: 'Logo e lettering / NuhNik',
    tigerTitle: 'Tiger Slap · Logo de banda · Dinamite Studio',
    tigerDescription: 'Logo da banda Tiger Slap pelo Dinamite Studio: um T desenhado na cara de um tigre, aplicado em banners de palco e merch.',
    tsKind: 'Logo de banda', tsHeroTitle: 'Um T com garras.', tsHeroText: 'O logo que desenhei para a Tiger Slap e que foi parar no banner atrás deles no palco.',
    tsIdeaLabel: 'A ideia', tsIdeaTitle: 'Um tigre, uma letra.',
    tsIdea1: 'O T do nome é a própria cara do tigre: a faixa preta da testa e do nariz forma a letra, com um olho de cada lado.',
    tsIdea2: 'De perto, você lê um T. De longe, é um tigre te encarando. Dentro do círculo, vira um selo que funciona em qualquer lugar.',
    tsStageLabel: 'No palco', tsStageTitle: 'Atrás da banda.',
    tsStageText: 'Impresso grande no banner, o selo continua legível lá do fundo da casa enquanto eles tocam.',
    tsVocal: 'Vocal', tsDrums: 'Bateria',
    tsWordLabel: 'Palavra da banda', tsQuote: '“Trabalhar com ele foi tranquilo do começo ao fim: o tipo de colaboração que você espera quando contrata um profissional de verdade.”',
    tsEndKicker: 'Logo de banda', tsFooter: 'Logo de banda / Tiger Slap',
    flashTitle: 'Tattoo Flash · Estudo de estilo · Dinamite Studio',
    flashDescription: 'Tattoo Flash pelo Dinamite Studio: estudo de estilo old school, desenhado à mão livre no digital. Uma pin-up, uma língua com quatro ases e um crânio de touro em chamas.',
    tfKind: 'Estudo de estilo', tfHeroTitle: 'Old school, de propósito.', tfHeroText: 'Esse é um estudo de estilo, não um trabalho de cliente. Eu queria treinar o flash old school, então desenhei à mão livre no digital: contorno preto grosso, cor chapada e pouca sombra, as regras clássicas que mantêm uma tatuagem legível por anos.', tfCredit: 'Estudo de estilo por Pedro Lucas / Pelucio',
    tfStyleLabel: 'O estilo', tfStyleTitle: 'Feito para ser tatuado.',
    tfStyle1: 'Contorno preto grosso, cor chapada e poucas sombras: as regras do old school que mantêm a tatuagem legível por anos.',
    tfStyle2: 'Cada desenho é feito para funcionar sozinho, pronto para ir do papel para a pele.',
    tfPinupLabel: 'Pin-up', tfPinupText: 'Uma marinheira loira piscando, com o letreiro clássico embaixo.',
    tfPairLabel: 'Flash', tfPairTitle: 'Sorte e fogo.', tfTongue: 'Língua com quatro ases', tfSkull: 'Crânio de touro em chamas',
    tfSealLabel: 'Assinatura', tfSealTitle: 'Assinado em cada folha.',
    tfSealText: 'O monograma RCS fecha cada desenho como um carimbo, no mesmo traço ornamental do flash.',
    tfEndKicker: 'Estudo de estilo · À mão livre no digital', tfFooter: 'Estudo de estilo / Tattoo Flash',
    rcsTitle: 'RCS · Resenha é Coisa Séria · Dinamite Studio',
    rcsDescription: 'RCS · Resenha é Coisa Séria pelo Dinamite Studio: um monograma ornamental e uma turma de personagens para uma coleção de camisetas.',
    rcKind: 'Logo, personagens e camisetas', rcHeroText: 'Um projeto experimental, feito inteiramente por mim. Um monograma rebuscado de R, C e S dentro de um círculo duplo e uma turma de personagens, um para cada camiseta. A graça está no selo todo sério para um nome que fala de resenha.',
    rcLogoLabel: 'O logo', rcLogoTitle: 'Letras sérias para um nome nem tão sério.',
    rcLogo1: 'Um monograma ornamental com R, C e S entrelaçados, dentro de um círculo duplo.',
    rcLogo2: 'O acabamento clássico brinca com o humor do nome, e o selo cabe pequeno no peito de cada camiseta.',
    rcCastLabel: 'A coleção', rcCastTitle: 'Um personagem por camiseta.',
    rcCastText: 'Um palhaço com balão, um frasco que anda, um globo e uma criatura espacial.',
    rcClown: 'Palhaço', rcFlask: 'Frasco', rcGlobe: 'Globo', rcSpace: 'Espaço',
    rcEndKicker: 'Projeto experimental · Logo + personagens + camisetas', rcCredit: 'Projeto experimental por Pedro Lucas / Pelucio', rcFooter: 'Logo e camisetas / RCS',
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
    fullTestimonial: 'Full client testimonial', viewProject: 'See the full project',
    pierreCoverMeta: 'DJ Pierre · Live', pierreCoverTitle: 'The identity, live on stage.'
  };
  // t('key', {vars}) returns the text in the current language; unknown keys return the key itself.
  window.t = (key, vars = {}) => {
    const text = (lang === 'pt' ? pt[key] : undefined) ?? en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');
  };
  window.siteLang = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  if (lang === 'pt') {
    // Pages other than the home page name their own title and description keys (data-page="pierre" → pierreTitle).
    const page = document.documentElement.dataset.page || '';
    document.title = pt[page + 'Title'] ?? pt.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pt[page + 'Description'] ?? pt.description);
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
