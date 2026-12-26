// Carousel controls are generated from each list, including the nine featured artworks.
const projectPost = { image: 'assets/citta-della.webp', title: 'Citta Della Pizzaria', description: 'Visual identity & illustrated mascot for a pizzeria.', alt: 'Citta Della Pizzaria identity and illustrated chef mascot by Dinamite Studio.' };
const pendingPosts = (label, start = 1) => Array.from({ length: 7 - start }, (_, i) => ({ title: `${label} ${String(start + i).padStart(2, '0')}`, pending: true }));
const carouselPosts = {
  featured: [
    { image: 'assets/featured-v3/1.webp', title: 'Citta Della Pizzaria', description: 'Visual identity & illustrated mascot for a pizzeria.', alt: 'Citta Della Pizzaria lettering and chef mascot on a blue background.' },
    { image: 'assets/featured-v3/dragonite.webp', title: 'Dragonite', description: 'Character illustration.', alt: 'Dragonite flying through a bright blue sky with white clouds.' },
    { image: 'assets/featured-v3/2.webp', title: 'Tusca 2023', description: 'Mascot illustration & T-shirt graphics.', alt: 'Yellow Tusca 2023 T-shirts featuring an illustrated boar mascot.' },
    { image: 'assets/featured-v3/mascosts.webp', title: 'Mascots', description: 'A selection of illustrated characters.', alt: 'Black-and-white character collection: woman, globe, magician, carton, television and toucan.' },
    { image: 'assets/featured-v3/5.webp', title: 'Nofronte Stage', description: 'Logo design & graphic identity.', alt: 'Purple and yellow Nofronte Stage logo variations.' },
    { image: 'assets/featured-v3/4.webp', title: 'RCS · Ninguém tá puro', description: 'Character illustration & lettering.', alt: 'Red and white clown and balloon character illustration on a black background.' },
    { image: 'assets/featured-v3/3.webp', title: 'Matadouro', description: 'Mascot illustration & T-shirt graphics.', alt: 'Black Matadouro T-shirts and a cartoon television mascot on a red background.' },
    { image: 'assets/featured-v3/6.webp', title: 'Resenha é Coisa Séria', description: 'Mascot illustration & T-shirt graphics.', alt: 'Black RCS T-shirts featuring a green cartoon flask mascot.' },
    { image: 'assets/featured-v3/camel.webp', title: 'Camel Club · Dunas Bar', description: 'Visual identity & packaging applications.', alt: 'Red and white Camel Club branding with camel logo, drink cup and food packaging.' }
  ],
  feedback: [
    { image: 'assets/feedback/liver.webp', title: 'Feedback 01', fullArtwork:true, alt: 'Red cartoon liver mascot raising a beer mug on black.' },
    { image: 'assets/feedback/rep-gringa.webp', title: 'Rep Gringa', fullArtwork:true, alt: 'Rep Gringa 15th anniversary T-shirt artwork with illustrated characters and lettering on black.' },
    { image: 'assets/feedback/dj-pierre.webp', title: 'DJ Pierre', fullArtwork:true, alt: 'Pierre O Bom lettering and a magician with a pink crystal ball on black.' },
    ...pendingPosts('Feedback', 4)
  ],
  projects: [projectPost, ...pendingPosts('Project', 2)]
};

const featuredBackgrounds = ['#0073c7','#0180ff','#c18600','#ffffff','#70338c','#000000','#740000','#b3b3b3','#ff0009'];
carouselPosts.featured.forEach((post, index) => {
  const name = post.image.split('/').pop().replace('.webp', '');
  post.image = `assets/featured-clean/${name}.webp`;
  post.fullImage = `assets/featured-clean/${name}-full.webp`;
  post.background = featuredBackgrounds[index];
  post.extendBackground = [1,2,6,7,8].includes(index);
});

// Present the supplied projects instead of empty portfolio slots.
carouselPosts.projects = [0,2,4,6,7,8].map(index => ({...carouselPosts.featured[index]}));
carouselPosts.projects[0].page = 'citta-della.html';
carouselPosts.projects[0].gallery = [
  {src:'assets/projects/cittadella/tv-pizza.webp', alt:'Citta Della identity on a vintage television with pizza and blue checkered paper.'},
  {src:'assets/projects/cittadella/peca-1.webp', alt:'Citta Della campaign: friends sharing pizza with branded placemats and packaging.'},
  {src:'assets/projects/cittadella/caixa-pizza.webp', alt:'Citta Della pizza box with chef mascot and red and blue checkered details.'},
  {src:'assets/projects/cittadella/peca-2.webp', alt:'Citta Della campaign with a vintage television and the slogan Para todos os momentos.'}
];
carouselPosts.projects.splice(1,0,{
  title:'DJ Pierre', description:'Mascot illustration, lettering & T-shirt graphics.',
  page:'dj-pierre.html',
  cover:{lettering:'assets/projects/dj-pierre/case/lettering-cromado.webp', meta:'pierreCoverMeta', title:'pierreCoverTitle'}, // black slide around the vertical video
  video:'assets/projects/dj-pierre/pierre.mp4', poster:'assets/projects/dj-pierre/identity.webp',
  gallery:[
    {src:'assets/projects/dj-pierre/poster-quadrado.webp',fullSrc:'assets/projects/dj-pierre/poster.webp',alt:'Pierre O Bom poster: pink gothic lettering over the grinning magician with the DJ Pierre crystal ball, on black.'},
    {src:'assets/projects/dj-pierre/shirt.webp',alt:'DJ Pierre black T-shirts with lettering and magician mascot.'},
    {src:'assets/projects/dj-pierre/illustration.webp',alt:'DJ Pierre magician illustration with glowing pink lettering.'},
    {src:'assets/projects/dj-pierre/lettering.webp',alt:'Pierre O Bom iridescent lettering on black.'}
  ]
});
Object.assign(carouselPosts.projects.find(post=>post.title==='Camel Club · Dunas Bar'),{
  image:'assets/projects/camel-club/logo.webp', fullImage:'assets/projects/camel-club/logo.webp',
  alt:'Camel Club Dunas Bar circular camel logo in red and white.',
  background:'#e30613', extendBackground:false, squareLogo:true,
  page:'camel-club.html',
  gallery:[
    {src:'assets/projects/camel-club/comida.webp',alt:'Camel Club food, branded cup and napkin mockup.'},
    {src:'assets/projects/camel-club/papel.webp',alt:'Camel Club patterned wrapping paper mockup.'},
    {src:'assets/projects/camel-club/embalagem.webp',alt:'Camel Club branded takeaway bag mockup.'},
    {src:'assets/projects/camel-club/faixada.webp',alt:'Camel Club red storefront and illuminated logo mockup.'}
  ]
});
const camelProjectIndex=carouselPosts.projects.findIndex(post=>post.squareLogo);
carouselPosts.projects.splice(2,0,...carouselPosts.projects.splice(camelProjectIndex,1));
carouselPosts.projects = carouselPosts.projects.filter(post => post.gallery?.length >= 3);
carouselPosts.projects.push({
  page:'rcs.html', title:'RCS · Resenha é Coisa Séria', description:'Logo design, character illustration & T-shirt graphics.',
  image:'assets/projects/rcs/logo.webp', fullImage:'assets/projects/rcs/logo.webp',
  alt:'Black RCS monogram inside a circular frame on white.', background:'#fff', lightBackground:true,
  gallery:[
    {src:'assets/projects/rcs/space-shirt.webp',alt:'RCS black T-shirts with a green space mascot on a blue background.'},
    {src:'assets/projects/rcs/clown-shirt.webp',alt:'RCS black T-shirts with a clown and balloon illustration on a red background.'},
    {src:'assets/projects/rcs/globe-shirt.webp',alt:'RCS black T-shirts with an illustrated globe on a green background.'},
    {src:'assets/projects/rcs/flask-shirt.webp',alt:'RCS black T-shirts with a green flask mascot on a white background.'}
  ]
});
carouselPosts.projects.push({
  page:'tattoo-flash.html', title:'Tattoo Flash', description:'Old-school style study, drawn freehand on digital.',
  image:'assets/projects/rcs-flash/capa.webp', fullImage:'assets/projects/rcs-flash/capa.webp',
  alt:'Old-school tattoo flash on textured paper: Sueca pin-up, tongue with four aces, flaming bull skull, the RCS monogram and the Dinamite Studio logo.',
  background:'#e2ddda', lightBackground:true, paperBackground:true,
  gallery:[
    {src:'assets/projects/rcs-flash/lingua.webp',alt:'Old-school tattoo of a red tongue with four aces, a ribbon banner and two flowers.'},
    {src:'assets/projects/rcs-flash/sueca.webp',alt:'Old-school pin-up tattoo winking under a sailor hat, with the word SUECA.'},
    {src:'assets/projects/rcs-flash/caveira.webp',alt:'Old-school tattoo of a bull skull in orange and red flames.'},
    {src:'assets/projects/rcs-flash/monograma.webp',alt:'RCS ornamental monogram inside a double circle.'}
  ]
});
carouselPosts.projects.push({
  page:'nuhnik.html', title:'NuhNik', description:'Logo lettering, monogram & illustration.',
  image:'assets/projects/nuhnik/capa.webp', fullImage:'assets/projects/nuhnik/capa.webp',
  alt:'NuhNik identity on black: spiky lettering logo, an N monogram with a lightning bolt and a fist gripping a lightning bolt, in black, white and yellow.',
  background:'#030303',
  gallery:[
    // The cover already shows all three marks on black: the tiles add the wordmark up close and the white versions.
    {src:'assets/projects/nuhnik/escrita.webp',alt:'NuhNik spiky lettering logo inside a yellow and white burst, on black.'},
    {src:'assets/projects/nuhnik/monograma-branco.webp',alt:'Blocky 3D letter N monogram with a yellow lightning bolt, on white.'},
    {src:'assets/projects/nuhnik/raio-branco.webp',alt:'Illustrated fist gripping a long yellow lightning bolt, black version on white.'}
  ]
});
carouselPosts.projects.push({
  page:'tiger-slap.html', title:'Tiger Slap', description:'Band logo, applied to stage banners and merch.',
  image:'assets/projects/banda-t/capa.webp', fullImage:'assets/projects/banda-t/capa.webp',
  alt:'Tiger Slap live: the singer in a tiger-print shirt, the bassist bent over his bass and the drummer in front of the red T logo banner.',
  background:'#2d2722', blurBackdrop:true,
  gallery:[
    // The logo and the two stage photos (the fourth tile opens the project page).
    {src:'assets/projects/banda-t/logo-laranja.webp',alt:'Tiger Slap logo: the face of a tiger in a circle, with the stripe down its forehead and nose forming a T, orange on black.'},
    {src:'assets/projects/banda-t/capa.webp',alt:'Tiger Slap live: the singer, the bassist and the drummer in front of the red T logo banner.'},
    {src:'assets/projects/banda-t/bateria.webp',alt:'Drummer smiling mid-song in front of the red logo banner.'}
  ]
});
carouselPosts.projects.push({
  page:'ze-carioca.html', title:'Zé Carioca', description:'Fan art for the cover of my MPB playlist.',
  fullImage:'assets/projects/ze-carioca/poster.webp',
  alt:'Zé Carioca, a green parrot in a straw hat and bow tie, laughing with a cigar in front of Rio de Janeiro and a yellow sun.',
  cover:{lettering:'assets/projects/ze-carioca/mpb-lettering.webp', meta:'zeCoverMeta', title:'zeCoverTitle', theme:'ze-cover'}, // same layout as the DJ Pierre slide, with the poster in the frame
  image:'assets/projects/ze-carioca/poster.webp',
  gallery:[
    // Sketch, line art, colour: the process in three tiles.
    {src:'assets/projects/ze-carioca/rascunho-quadrado.webp',alt:'Pencil sketch of Zé Carioca in a top hat, laughing with a cigar.'},
    {src:'assets/projects/ze-carioca/arte-final.webp',alt:'Clean black line art of Zé Carioca inside a circle.'},
    {src:'assets/projects/ze-carioca/cor.webp',alt:'Zé Carioca in color inside a dark green circle with yellow MPB script lettering.'}
  ]
});
carouselPosts.projects.push({
  page:'websites.html', title:'Websites', description:'Websites I designed and coded, live right now.',
  image:'assets/projects/websites/capa.webp', fullImage:'assets/projects/websites/capa.webp',
  alt:'Two websites on yellow: República Matadouro and Enactus São Carlos in browser windows, with a phone in front.',
  background:'#ffb800',
  gallery:[
    {src:'assets/projects/websites/tile-matadouro.webp',alt:'República Matadouro website: the residents in a group photo under the menu.'},
    {src:'assets/projects/websites/tile-enactus.webp',alt:'Enactus São Carlos website: students lifting trophies.'},
    {src:'assets/projects/websites/tile-phone.webp',alt:'The Enactus website on a phone, on yellow.'}
  ]
});
// Display order: open with the strongest pieces and alternate styles (black / colour / paper).
const projectOrder = ['NuhNik','Websites','Citta Della Pizzaria','Tiger Slap','Zé Carioca','Tattoo Flash','DJ Pierre','Camel Club · Dunas Bar','RCS · Resenha é Coisa Séria'];
// Caption under the main carousel, in plain words (Portuguese in descriptionsPt).
const projectCopy = {
  'NuhNik':'Three logos for one name: lettering, monogram and symbol.',
  'Websites':'Websites I designed and coded, live right now.',
  'Citta Della Pizzaria':'A retro rebranding study for a pizzeria, with a chef mascot.',
  'Tiger Slap':'A band logo that ended up on the stage banner.',
  'Zé Carioca':'Fan art of Zé Carioca for the cover of my MPB playlist.',
  'Tattoo Flash':'An old-school flash study, drawn freehand on digital.',
  'DJ Pierre':'A magician mascot, chrome lettering and a shirt for a DJ.',
  'Camel Club · Dunas Bar':'A concept identity for a Middle Eastern restaurant.',
  'RCS · Resenha é Coisa Séria':'My own experiment: a monogram and a T-shirt collection.'
};
carouselPosts.projects.forEach(post => { if (projectCopy[post.title]) post.description = projectCopy[post.title]; });
// Name shown to the visitor: only the websites page has a translated one.
const shownTitle = post => post.title === 'Websites' && siteLang === 'pt' ? t('titleWebsites') : post.title;
carouselPosts.projects.sort((a,b) => {
  const ia = projectOrder.indexOf(a.title), ib = projectOrder.indexOf(b.title);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});
// Match the first carousel's fixed canvas to the user's horizontal exports.
carouselPosts.featured.forEach(post => {
  const name = post.image.split('/').pop().replace('.webp','');
  post.image = `assets/featured-v2/${name}.webp`;
  post.fullImage = post.image;
  post.extendBackground = false;
});
const feedbackQuotes = [
  'I am really happy with the result, I felt that the design was well executed and that you communicated quickly and clearly. Any suggestions or alterations were taken with grace, and I really liked your implementation of color coordination throughout such as the purple and green vessels being reflected in the coloration of the eyes as well.\n\nI appreciate the work and am thankful for your help in making this project come to life!',
  'I’m the one who should thank you, my king, the artwork turned out really great. Honestly, from the heart, we’ll definitely call you again to create more pieces like this.',
  '' // DJ Pierre: add the real testimonial here to show this slide again.
];
carouselPosts.feedback = carouselPosts.feedback.slice(0,3)
  // Only testimonials with both the text and the client's name are shown.
  .map((post,index) => ({...post, quote:feedbackQuotes[index], author:['Dallas Sprout','@REP_GRINGA','@DJPIERREBOM'][index]}))
  .filter(post => post.quote && post.author);
carouselPosts.feedback.push({
  image:'assets/band-logo-feedback.webp', title:'Tiger Slap', author:'Alessandro - Tiger Slap',
  alt:'Tiger Slap logo: an orange and black tiger face in a circle, with white eyes and a T down the middle.',
  fullArtwork:true, longQuote:true,
  quote:`We were incredibly lucky to find Pedro Lucas Silva de Araújo (Pelucio) to design our band's logo. After speaking with many different artists, he came along at exactly the right moment and helped us move forward with confidence after what had become a rather confusing search.

What immediately stood out was his professional and structured approach, his clear and direct communication, and the genuine care he took in understanding our ideas and requests. Working with him was smooth from start to finish: the kind of collaboration you hope for when hiring a true professional.

Throughout every important stage of the project, Pelucio kept us updated, shared his progress, and actively asked for our feedback. It never felt like we were simply waiting for the final result; we felt involved in the creative process from beginning to end. You can tell he genuinely cares about both the journey and the outcome, and that dedication is clearly reflected in the final design.

We couldn't be happier with our new logo. Thank you, Pelucio, for your outstanding work. We wholeheartedly recommend you to anyone looking for a talented, reliable, and passionate graphic artist!`
});
carouselPosts.feedback.push({
  image:'assets/projects/nuhnik/capa.webp', title:'NuhNik', author:'Nikolas - NuhNik',
  alt:'NuhNik logos on black: the NN monogram, a skeleton hand gripping a lightning bolt and the Nuh Nik starburst lettering.',
  fullArtwork:true,
  quote:'Man, it turned out exactly how I wanted. Damn! It came out just like we agreed, just like we talked about. I really liked the ideas you suggested, some of the details about the identity. I think you added a lot, dude. Thanks so much!!!\n\nAnd soon we’re moving on to part 2 of this project.'
});

// Portuguese versions of the reviews, matched by slide title.
const feedbackPt = {
  'NuhNik': 'Nuh mano, ficou do jeito que eu queria. PQP! Ficou do jeito que a gente combinou, do que a gente conversou. Gostei muito das ideias que você sugeriu, de alguns detalhes a respeito da identidade. Acho que tu agregou demais, velho. Valeu demais!!!\n\nE futuramente já vamos para a parte 2 desse projeto.',
  'Feedback 01': 'Estou muito feliz com o resultado. Senti que o design foi muito bem executado e que você se comunicou de forma rápida e clara. Todas as sugestões e alterações foram recebidas com boa vontade, e gostei muito de como você trabalhou as cores ao longo da arte, como os vasos roxo e verde refletidos na cor dos olhos.\n\nAgradeço pelo trabalho e pela ajuda para tirar esse projeto do papel!',
  'Rep Gringa': 'Eu que agradeço, meu rei, a arte ficou muito boa. Sinceramente, de coração, com certeza vamos te chamar de novo para criar mais peças assim.',
  'Tiger Slap': `Tivemos muita sorte de encontrar o Pedro Lucas Silva de Araújo (Pelucio) para criar o logo da nossa banda. Depois de conversar com vários artistas, ele apareceu no momento certo e nos ajudou a seguir com confiança depois de uma busca que tinha ficado bem confusa.

O que chamou atenção logo de cara foi o jeito profissional e organizado dele, a comunicação clara e direta e o cuidado genuíno em entender nossas ideias e pedidos. Trabalhar com ele foi tranquilo do começo ao fim: o tipo de parceria que você espera quando contrata um profissional de verdade.

Em todas as etapas importantes do projeto, o Pelucio nos manteve atualizados, mostrou o andamento e pediu nossa opinião. Nunca parecia que estávamos só esperando o resultado final; nos sentimos parte do processo criativo do início ao fim. Dá para ver que ele se importa de verdade com o caminho e com o resultado, e essa dedicação aparece claramente no design final.

Não poderíamos estar mais felizes com nosso novo logo. Obrigado, Pelucio, pelo trabalho excelente. Recomendamos você de coração para quem procura um artista gráfico talentoso, confiável e apaixonado pelo que faz!`
};
if (siteLang === 'pt') carouselPosts.feedback.forEach(post => { if (feedbackPt[post.title]) post.quote = feedbackPt[post.title]; });

const descriptionsPt = {
  'Websites I designed and coded, live right now.': 'Sites que desenhei e programei, no ar agora.',
  'Three logos for one name: lettering, monogram and symbol.': 'Três logos para um nome: lettering, monograma e símbolo.',
  'A retro rebranding study for a pizzeria, with a chef mascot.': 'Estudo de rebranding retrô para uma pizzaria, com um pizzaiolo de mascote.',
  'A band logo that ended up on the stage banner.': 'Logo de banda que foi parar no banner do palco.',
  'Fan art of Zé Carioca for the cover of my MPB playlist.': 'Fan art do Zé Carioca para a capa da minha playlist de MPB.',
  'An old-school flash study, drawn freehand on digital.': 'Estudo de flash old school, desenhado à mão livre no digital.',
  'A magician mascot, chrome lettering and a shirt for a DJ.': 'Um mago de mascote, lettering cromado e camiseta para um DJ.',
  'A concept identity for a Middle Eastern restaurant.': 'Identidade conceitual para um restaurante árabe.',
  'My own experiment: a monogram and a T-shirt collection.': 'Um experimento meu: monograma e coleção de camisetas.'
};
const describe = post => {
  const text = post.description || 'More work coming soon.';
  return siteLang === 'pt' ? (descriptionsPt[text] || (post.description ? text : 'Mais trabalhos em breve.')) : text;
};

// Two identical runs create a seamless marquee, including after a viewport resize.
document.querySelectorAll('.ticker').forEach(ticker => {
  const run = ticker.querySelector('span');
  run.className = 'ticker-run';
  const track = document.createElement('div');
  track.className = 'ticker-track';
  track.append(run, run.cloneNode(true));
  ticker.replaceChildren(track);
});

// One shared modal keeps the artwork uncropped and keyboard focus inside the viewer.
const viewer = document.createElement('dialog');
viewer.className = 'art-viewer';
viewer.setAttribute('aria-label', 'Artwork preview');
const closeViewer = document.createElement('button');
closeViewer.type = 'button'; closeViewer.className = 'viewer-close'; closeViewer.setAttribute('aria-label', t('close'));
const viewerImage = document.createElement('img');
viewerImage.alt = '';
viewer.append(closeViewer, viewerImage); document.body.append(viewer);
let viewerTrigger = null;
const openArtwork = (image, title, trigger) => {
  viewerTrigger = trigger; viewerImage.src = image.src; viewerImage.alt = image.alt || title;
  if (!viewer.open) viewer.showModal();
  document.documentElement.classList.add('viewer-open');
  closeViewer.focus();
};
closeViewer.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => {
  document.documentElement.classList.remove('viewer-open');
  viewerImage.removeAttribute('src');
  if (viewerTrigger?.isConnected) viewerTrigger.focus({preventScroll:true});
});
const artworkButton = (image, title) => {
  const button = document.createElement('button'); button.type = 'button'; button.className = 'artwork-open';
  button.setAttribute('aria-label', t('enlarge', {title})); button.setAttribute('aria-haspopup', 'dialog');
  const img = document.createElement('img');
  const variants = portfolioImageSources[image.src];
  if(variants?.length){
    img.srcset = variants.map(v=>`${v.src} ${v.width}w`).join(', ');
    img.sizes = '(max-width: 760px) calc(100vw - 32px), 70vw';
  }
  img.loading='lazy';img.decoding='async';
  img.src = image.src; img.alt = image.alt || title;
  img.width = 1300; img.height = 520; button.append(img);
  button.addEventListener('click', () => openArtwork({src:image.fullSrc || image.src, alt:image.alt}, title, button));
  return button;
};

// Projects with their own page: the whole main frame links to it, with a visible label.
const projectPageLink = post => {
  const link = document.createElement('a');
  link.className = 'project-page-link'; link.href = post.page; // same tab: the project page keeps the site menu
  link.setAttribute('aria-label', `${t('viewProject')}: ${shownTitle(post)}`);
  const label = document.createElement('span'); label.className = 'project-page-label';
  label.textContent = `${t('viewProject')} ↗`;
  link.append(label);
  return link;
};

document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const posts = carouselPosts[carousel.dataset.carousel];
  carousel.replaceChildren();
  const track = document.createElement('div');
  track.className = 'carousel-track';
  const slides = posts.map((post, index) => {
    const slide = document.createElement('article');
    slide.className = 'carousel-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', t('of', {n:index + 1, total:posts.length, title:shownTitle(post)}));
    if (post.video) {
      slide.classList.add('project-video-slide');
      const video=document.createElement('video');
      video.poster=portfolioImageSources[post.poster]?.find(v=>v.width===960)?.src || post.poster; video.controls=false;
      video.playsInline=true; video.preload='none';
      video.muted=true; video.defaultMuted=true; video.loop=true; video.autoplay=true;
      video.setAttribute('aria-label',`${shownTitle(post)}: project video`);
      if (post.cover) {
        // A designed cover (like the stage slide of the project page) instead of the video floating on white.
        slide.classList.add('video-cover');
        const copy=document.createElement('div'); copy.className='video-cover-copy';
        const meta=document.createElement('p'); meta.className='video-cover-meta'; meta.textContent=t(post.cover.meta);
        const title=document.createElement('p'); title.className='video-cover-title'; title.textContent=t(post.cover.title);
        const lettering=document.createElement('img'); lettering.className='video-cover-lettering'; lettering.src=post.cover.lettering; lettering.alt=''; lettering.loading='lazy'; lettering.decoding='async';
        copy.append(meta,title,lettering);
        const frame=document.createElement('div'); frame.className='video-cover-frame'; frame.append(video);
        slide.append(copy,frame);
      } else slide.append(video);
      // Play only while this project and its section are visible.
      let inView=false;
      const syncPlayback=()=>{
        if(!inView || document.hidden || video.closest('[inert],[hidden]')) video.pause();
        else {
          if(!video.getAttribute('src')) video.src=post.video;
          video.play().catch(()=>{});
        }
      };
      new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;syncPlayback();},{threshold:0.1}).observe(video);
      new MutationObserver(syncPlayback).observe(carousel.closest('[data-slide]'),{attributes:true,subtree:true,attributeFilter:['inert','hidden']});
      document.addEventListener('visibilitychange',syncPlayback);
    } else if (post.image && post.quote) {
      slide.classList.add('feedback-story');
      if(post.fullArtwork) slide.classList.add('feedback-full-art');
      if(post.longQuote) slide.classList.add('feedback-long');
      const art = artworkButton({src:post.image, alt:post.alt}, shownTitle(post));
      art.classList.add('feedback-art');
      const copy = document.createElement('div'); copy.className = 'feedback-copy';
      if(post.longQuote) { copy.tabIndex=0; copy.setAttribute('role','region'); copy.setAttribute('aria-label',t('fullTestimonial')); }
      const quote = document.createElement('blockquote'); quote.textContent = post.quote;
      const author = document.createElement('p'); author.className = 'feedback-author'; author.textContent = post.author;
      copy.append(quote,author); slide.append(art,copy);
    } else if (post.image) {
      if(post.lightBackground) slide.classList.add('light-project-slide');
      if(post.paperBackground) slide.classList.add('paper-project-slide');
      // Photos: fill the frame's spare space with a blurred copy of the same photo.
      if(post.blurBackdrop){ slide.classList.add('photo-project-slide'); slide.style.setProperty('--photo', `url("${post.image}")`); }
      if (post.background) slide.style.setProperty('--art-background', post.background);
      if (post.extendBackground) {
        slide.classList.add('extended-art-background');
        slide.style.setProperty('--art-fill', `url("${post.image}")`);
      }
      const art=artworkButton({src:post.image, fullSrc:post.fullImage, alt:post.alt}, shownTitle(post));
      if(post.cover){
        // Copy and lettering on the left, the artwork framed on the right (same layout as the DJ Pierre video cover).
        slide.classList.add('project-video-slide','video-cover','image-cover',post.cover.theme);
        const copy=document.createElement('div'); copy.className='video-cover-copy';
        const meta=document.createElement('p'); meta.className='video-cover-meta'; meta.textContent=t(post.cover.meta);
        const title=document.createElement('p'); title.className='video-cover-title'; title.textContent=t(post.cover.title);
        const lettering=document.createElement('img'); lettering.className='video-cover-lettering'; lettering.src=post.cover.lettering; lettering.alt=''; lettering.loading='lazy'; lettering.decoding='async';
        copy.append(meta,title,lettering);
        art.classList.add('video-cover-frame');
        slide.append(copy,art);
      } else {
      if(post.squareLogo){
        art.classList.add('square-logo-art');
        const frame=document.createElement('span');frame.className='square-logo-frame';
        frame.append(art.querySelector('img'));art.append(frame);
      }
      slide.append(art);
      }
    } else {
      const copy = document.createElement('div'); copy.className = 'slide-copy';
      const title = document.createElement('h3'); title.textContent = shownTitle(post);
      const description = document.createElement(post.quote ? 'blockquote' : 'p');
      description.textContent = post.quote || t('comingSoon');
      if (post.quote) { copy.classList.add('testimonial'); copy.append(description); }
      else copy.append(title, description);
      if (post.author) {
        const author = document.createElement('p'); author.className = 'testimonial-author'; author.textContent = post.author; copy.append(author);
        if (post.role) { const role = document.createElement('p'); role.className = 'testimonial-role'; role.textContent = post.role; copy.append(role); }
      }
      slide.append(copy);
    }
    if (post.page && carousel.dataset.carousel !== 'projects') slide.append(projectPageLink(post));
    track.append(slide);
    return slide;
  });
  const createButton = (label, className, text) => {
    const button = document.createElement('button'); button.type = 'button';
    button.className = className; button.setAttribute('aria-label', label);
    button.textContent = text; return button;
  };
  const dots = document.createElement('div'); dots.className = 'carousel-dots';
  dots.setAttribute('role', 'group'); dots.setAttribute('aria-label', t('choose'));
  const status = document.createElement('p'); status.className = 'sr-only';
  status.setAttribute('aria-live', 'polite'); status.setAttribute('aria-atomic', 'true');
  let current = 0;
  // The first slide sits at the left edge, the last at the right, the others in the middle with a neighbour on each side.
  // --step and --side come from brand.css.
  const restPosition = () => `calc(${-current} * var(--step, 100%) + ${current === 0 ? 0 : current === posts.length - 1 ? 2 : 1} * var(--side, 0px))`;
  const show = (index, announce = true) => {
    current = (index + posts.length) % posts.length;
    track.style.transform = `translateX(${restPosition()})`;
    slides.forEach((slide, i) => { slide.inert = i !== current; slide.setAttribute('aria-hidden', String(i !== current)); slide.classList.toggle('is-before', i < current); });
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
    // Load this slide's art and its neighbours' now, so none of them shows up blank.
    [current - 1, current, current + 1].forEach(i => slides[i]?.querySelectorAll('img[loading=lazy]').forEach(img => { img.loading = 'eager'; }));
    carousel.dataset.index = String(current);
    const caption = document.querySelector(`[data-caption="${carousel.dataset.carousel}"]`);
    if (caption) {
      const titleEl = caption.querySelector('.project-title') || caption.querySelector('span');
      titleEl.textContent = shownTitle(posts[current]);
      caption.querySelector('p').textContent = describe(posts[current]);
      // Counter and "next project" button make the other projects visible without guessing at the arrows.
      const count = caption.querySelector('.project-count');
      if (count) count.textContent = `${String(current + 1).padStart(2,'0')} / ${String(posts.length).padStart(2,'0')}`;
      const nextProject = caption.querySelector('.next-project');
      if (nextProject && posts.length > 1) {
        nextProject.hidden = false;
        nextProject.textContent = `${t('nextProject', {title:shownTitle(posts[(current + 1) % posts.length])})} ›`;
        nextProject.onclick = () => show(current + 1);
      }
    }
    // The big heading over the main carousel names the work on show instead of a generic "Projects".
    if (carousel.dataset.carousel === 'projects') {
      const heading = document.getElementById('projects-heading');
      // The display font has no accented capitals, so the heading drops the accents (the caption keeps them).
      if (heading) heading.textContent = shownTitle(posts[current]).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    }
    if (carousel.dataset.carousel === 'featured') {
      document.querySelectorAll('.featured-thumb').forEach((tile, i) => {
        const index = (current + i) % posts.length;
        const post = posts[index];
        tile.removeAttribute('aria-hidden'); tile.dataset.project = String(current);
        tile.setAttribute('aria-label', shownTitle(post));
        tile.classList.toggle('is-selected', i === 0);
        tile.replaceChildren();
        tile.style.setProperty('--art-background', post.background);
        const button = artworkButton({src:post.image, fullSrc:post.fullImage, alt:post.alt}, shownTitle(post));
        button.addEventListener('click', () => { show(index); viewerTrigger = carousel; });
        tile.append(button);
      });
    }
    if (carousel.dataset.carousel === 'projects') {
      const post = posts[current];
      const gallery = post.gallery || [{src:post.image, fullSrc:post.fullImage, alt:post.alt}];
      document.querySelectorAll('.project-tile').forEach((tile,i) => {
        tile.removeAttribute('aria-hidden');tile.dataset.project=String(current);
        tile.setAttribute('aria-label',`${shownTitle(post)}: ${t('artwork')} ${i+1}`);
        tile.replaceChildren();
        // The last tile is always the way into the project page (the big frame has no button of its own).
        if(post.page && i===3) {
          tile.removeAttribute('aria-label');
          const link=document.createElement('a');link.className='tile-project-link';link.href=post.page;
          link.setAttribute('aria-label',`${t('viewProject')}: ${shownTitle(post)}`);
          link.innerHTML='<span></span><b aria-hidden="true">↗</b>';link.firstChild.textContent=t('viewProject');
          tile.append(link);
        }
        else if(gallery[i]) {
          const art=artworkButton(gallery[i],`${shownTitle(post)}: ${t('artwork')} ${i+1}`);
          art.querySelector('img').sizes='(max-width: 760px) calc((100vw - 44px)/2), 25vw';
          tile.append(art);
        }
        else {
          const label=document.createElement('span');label.className='tile-pending';
          const title=document.createElement('strong');title.textContent=`Mockup ${String(i).padStart(2,'0')}`;
          const note=document.createElement('span');note.textContent=t('comingSoon');
          label.append(title,note);tile.append(label);
        }
      });
    }
    if (announce) status.textContent = t('of', {n:current + 1, total:posts.length, title:shownTitle(posts[current])});
  };
  posts.forEach((post, i) => {
    const dot = createButton(t('goTo', {n:i + 1, title:shownTitle(post)}), 'carousel-dot', '');
    dot.addEventListener('click', () => show(i)); dots.append(dot);
  });
  carousel.addEventListener('keydown', event => {
    if(event.target.closest('video')) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    show(event.key === 'Home' ? 0 : event.key === 'End' ? posts.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  // No arrows: the edge of the next slide shows at the side. Click it, or drag / swipe the carousel.
  let drag = null, justDragged = false;
  carousel.addEventListener('pointerdown', event => {
    justDragged = false;
    if (event.button || !event.isPrimary || event.target.closest('.carousel-dots')) return;
    // With a mouse, the review text stays selectable.
    if (event.pointerType === 'mouse' && event.target.closest('.feedback-copy')) return;
    drag = {x:event.clientX, y:event.clientY, id:event.pointerId, moving:false};
  });
  carousel.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moving) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      drag.moving = true; carousel.setPointerCapture(drag.id); carousel.classList.add('is-dragging');
    }
    track.style.transform = `translateX(calc(${restPosition()} + ${dx}px))`;
  });
  const endDrag = (event, cancelled) => {
    if (!drag || event.pointerId !== drag.id) return;
    const {moving, x} = drag, dx = event.clientX - x;
    drag = null; carousel.classList.remove('is-dragging');
    if (!moving) return;
    justDragged = true; setTimeout(() => { justDragged = false; }, 60);
    if (!cancelled && Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1));
    else track.style.transform = `translateX(${restPosition()})`;
  };
  carousel.addEventListener('pointerup', event => endDrag(event, false));
  carousel.addEventListener('pointercancel', event => endDrag(event, true));
  carousel.addEventListener('click', event => { if (justDragged) { event.preventDefault(); event.stopPropagation(); } }, true);
  // A click on either side strip goes that way. Measured from the resting layout, so quick clicks during the slide count too.
  carousel.addEventListener('click', event => {
    if (justDragged || !event.detail || event.target.closest('.carousel-dots')) return;
    const box = carousel.getBoundingClientRect(), spare = box.width - slides[current].offsetWidth;
    const left = current === 0 ? 0 : current === posts.length - 1 ? spare : spare / 2;
    const x = event.clientX - box.left;
    const step = x < left ? -1 : x > box.width - (spare - left) ? 1 : 0;
    if (!step) return;
    event.preventDefault(); event.stopPropagation(); show(current + step);
  }, true);
  carousel.append(track, dots, status);
  // The projects page links here as ?project=<name>: open the carousel on that project.
  const slug = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const wanted = carousel.dataset.carousel === 'projects' ? new URLSearchParams(location.search).get('project') : null;
  const start = wanted ? posts.findIndex(post => slug(post.title) === wanted) : -1;
  show(start > 0 ? start : 0, false);
});
