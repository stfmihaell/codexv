/* script.js */

// ==========================================
// 1. DATA E CONFIGURAÇÕES DO CASAL
// ==========================================
const dataInicio = new Date("2025-01-18T00:00:00").getTime();

const textoCarta = [
  "Às vezes, eu me pego pensando em como o meu mundo se transformou desde o instante em que você chegou. É algo difícil de traduzir em palavras, mas é como se, antes de você, a vida acontecesse em tons de cinza, e agora, cada pequeno detalhe brilha com uma cor única e vibrante. 🌈✨",
  "Há dias em que o silêncio ao seu lado diz tudo. Sem precisar pronunciar uma única palavra, apenas saber que você existe e que está em algum lugar desse mundo acalma a minha alma e traz paz ao meu coração. Você se tornou parte de mim de uma forma tão profunda que já não sei onde termino eu e onde começa você. 💜",
  "Quando a distância nos separa, a saudade chega em um piscar de olhos. Não é uma dor que machuca, mas sim um lembrete constante de como você é essencial e de como cada momento se torna incompleto sem a sua presença. Descobri que o meu refúgio favorito não é um lugar físico, uma praia ou uma viagem dos sonhos... o meu lugar favorito no universo é ao seu lado. 👩‍❤️‍👨🌊",
  "Com você, aprendi a valorizar a beleza dos instantes mais simples: um riso bobo e inesperado, uma conversa que se estende pela madrugada, uma mensagem de 'chegou bem?' ou aquele abraço apertado que parece fazer o próprio tempo parar e o mundo inteiro silenciar. É nessa simplicidade diária que encontrei o amor mais grandioso de todos. 🌸💬",
  "Se eu pudesse fazer um único pedido ao destino, seria o privilégio de viver infinitas histórias contigo. Quero celebrar cada uma das suas vitórias, segurar firme a sua mão nos dias nublados e caminhar lado a lado diante de qualquer desafio. Escolher amar você não é apenas um sentimento passageiro; é a decisão mais bonita e consciente que eu tomaria mil vezes na vida. 💍🌹",
  "Se um dia me perguntassem onde fica a minha verdadeira morada, eu responderia com toda a certeza do mundo: o meu lar é em você. Pois sinto que ganho vida a cada vez que imagino o seu sorriso iluminado, escuto o som da sua voz doce ou sinto o calor do seu abraço protetor. 🏠💖",
  "Obrigado por ser o meu porto seguro, a minha calmaria no meio da tempestade e a razão dos meus sorrisos mais sinceros. Eu te amo de um jeito leve, verdadeiro e infinitamente intenso. E enquanto o tempo continuar a correr, meu maior desejo é continuar escolhendo você, todos os dias, como se fosse sempre a nossa primeira vez... TE VIVO!!!! 💜✨🥺👑💕"
];

// ==========================================
// 2. INICIALIZAÇÃO E PARTÍCULAS CANVAS
// ==========================================
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 45;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.reset();
  }
  
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = Math.random() * 0.3 - 0.15;
    this.speedY = Math.random() * -0.5 - 0.1; // Sobem devagar
    this.alpha = Math.random() * 0.5 + 0.2;
    this.fadeSpeed = Math.random() * 0.005 + 0.002;
    this.color = Math.random() > 0.6 ? '#f43f5e' : '#a855f7'; // Rosa ou Roxo
    this.isHeart = Math.random() > 0.7; // Mistura estrelas e coraçõezinhos
  }
  
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha -= this.fadeSpeed;
    
    if (this.alpha <= 0 || this.y < -10) {
      this.reset();
      this.y = canvas.height + 10;
    }
  }
  
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    
    if (this.isHeart) {
      // Desenha um pequeno coração
      ctx.beginPath();
      const topCurveHeight = this.size * 0.3;
      ctx.moveTo(this.x, this.y + topCurveHeight);
      // Lado esquerdo do coração
      ctx.bezierCurveTo(
        this.x - this.size / 2, this.y - this.size / 2, 
        this.x - this.size, this.y + this.size / 3, 
        this.x, this.y + this.size
      );
      // Lado direito do coração
      ctx.bezierCurveTo(
        this.x + this.size, this.y + this.size / 3, 
        this.x + this.size / 2, this.y - this.size / 2, 
        this.x, this.y + topCurveHeight
      );
      ctx.fill();
    } else {
      // Desenha uma estrela cintilante simples
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
    }
    ctx.restore();
  }
}

function initParticles() {
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ==========================================
// 3. TRANSICÃO DO ENVELOPE (TELA INICIAL)
// ==========================================
let envelopeAberto = false;

function abrirEnvelope(event) {
  if (envelopeAberto) {
    lerCarta(event);
    return;
  }
  envelopeAberto = true;
  
  const container = document.getElementById('envelope-container');
  container.classList.add('open');
  
  // Explosão sutil de corações ao abrir a aba
  explodirCoracoes(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2, 15);
}

function lerCarta(event) {
  // Evita que clique na carta re-trigue abrirEnvelope
  if (event) event.stopPropagation();
  
  if (!envelopeAberto) return;
  
  // Explosão massiva de corações ao ler a carta
  explodirCoracoes(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2, 45);
  
  // Inicia a transição para a página 2 (Scrapbook)
  const telaInicial = document.getElementById('tela-inicial');
  const pagina2 = document.getElementById('pagina2');
  
  telaInicial.style.opacity = 0;
  setTimeout(() => {
    telaInicial.style.display = 'none';
    pagina2.style.display = 'block';
    
    // Inicia animações e contadores da página 2
    setTimeout(() => {
      pagina2.style.opacity = 1;
      iniciarContador();
      iniciarDigitacao();
      iniciarChuvaDeCoracoes();
    }, 50);
  }, 1000);
}

// ==========================================
// 4. MÁQUINA DE ESCREVER (CARTA ROMÂNTICA)
// ==========================================
let paragrafoAtual = 0;
let caractereAtual = 0;
const elementoMensagem = document.getElementById("mensagem");

function iniciarDigitacao() {
  elementoMensagem.innerHTML = "";
  digitarProximoParagrafo();
}

function digitarProximoParagrafo() {
  if (paragrafoAtual < textoCarta.length) {
    const p = document.createElement("p");
    elementoMensagem.appendChild(p);
    digitarCaractere(p, textoCarta[paragrafoAtual]);
  } else {
    // Remove o cursor piscante quando a digitação termina
    const cursor = document.querySelector(".cursor-typing");
    if (cursor) cursor.style.display = "none";
  }
}

function digitarCaractere(elementoParagrafo, texto) {
  const velocidade = 35; // Velocidade de digitação elegante
  
  if (caractereAtual < texto.length) {
    elementoParagrafo.innerHTML += texto.charAt(caractereAtual);
    caractereAtual++;
    
    // Auto-scroll para manter a digitação visível
    const container = document.querySelector(".texto-romantico-container");
    container.scrollTop = container.scrollHeight;
    
    setTimeout(() => digitarCaractere(elementoParagrafo, texto), velocidade);
  } else {
    // Parágrafo concluído, avança para o próximo após breve pausa
    paragrafoAtual++;
    caractereAtual = 0;
    setTimeout(digitarProximoParagrafo, 600);
  }
}

// ==========================================
// 5. SCRAPBOOK DE MEMÓRIAS (POLAROID CARDS)
// ==========================================
let fotoAtiva = 0;
const polaroidCards = document.querySelectorAll(".polaroid-card");
const fotoIndicador = document.getElementById("foto-indicador");
let carrosselAutomatico;

function atualizarPolaroid() {
  polaroidCards.forEach((card, index) => {
    card.className = "polaroid-card"; // Reset de classes
    
    if (index === fotoAtiva) {
      card.classList.add("active");
    } else if (index === (fotoAtiva - 1 + polaroidCards.length) % polaroidCards.length) {
      card.classList.add("prev");
    }
  });
  
  fotoIndicador.innerText = `${fotoAtiva + 1} / ${polaroidCards.length}`;
}

function proximaFoto() {
  resetCarrosselAutomatico();
  fotoAtiva = (fotoAtiva + 1) % polaroidCards.length;
  atualizarPolaroid();
}

function anteriorFoto() {
  resetCarrosselAutomatico();
  fotoAtiva = (fotoAtiva - 1 + polaroidCards.length) % polaroidCards.length;
  atualizarPolaroid();
}

function resetCarrosselAutomatico() {
  clearInterval(carrosselAutomatico);
  carrosselAutomatico = setInterval(() => {
    fotoAtiva = (fotoAtiva + 1) % polaroidCards.length;
    atualizarPolaroid();
  }, 7500); // 7.5 segundos por foto
}

// Inicializa o carrossel automático
resetCarrosselAutomatico();

// ==========================================
// 6. TEMPORIZADOR DE AMOR (CRONÔMETRO)
// ==========================================
const DOM_dias = document.getElementById("dias");
const DOM_horas = document.getElementById("horas");
const DOM_minutos = document.getElementById("minutos");
const DOM_segundos = document.getElementById("segundos");

function iniciarContador() {
  atualizarTempo();
  setInterval(atualizarTempo, 1000);
}

function atualizarTempo() {
  const agora = new Date().getTime();
  const diferenca = agora - dataInicio;

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

  // Formata com zero à esquerda se menor que 10
  DOM_dias.innerText = dias.toString().padStart(2, '0');
  DOM_horas.innerText = horas.toString().padStart(2, '0');
  DOM_minutos.innerText = minutos.toString().padStart(2, '0');
  DOM_segundos.innerText = segundos.toString().padStart(2, '0');
}

// ==========================================
// 7. ANIMAÇÕES DE CORAÇÕES CAINDO (CHUVA)
// ==========================================
function iniciarChuvaDeCoracoes() {
  setInterval(criarCoracaoCaindo, 450);
}

function criarCoracaoCaindo() {
  const emojis = ['💜', '💖', '💕', '🌷', '🌸', '❤️'];
  const coracao = document.createElement('div');
  coracao.classList.add('falling-heart');
  
  // Configuração randômica
  coracao.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  coracao.style.left = Math.random() * 100 + 'vw';
  
  const tamanho = Math.random() * 1.5 + 0.8;
  coracao.style.fontSize = tamanho + 'rem';
  
  const duracao = Math.random() * 4 + 4; // Entre 4 e 8 segundos
  coracao.style.animationDuration = duracao + 's';
  
  // Adiciona ao DOM e remove após animação
  document.body.appendChild(coracao);
  setTimeout(() => {
    coracao.remove();
  }, duracao * 1000);
}

// ==========================================
// 8. INTERATIVIDADE NO CLIQUE (CONFETE)
// ==========================================
window.addEventListener('click', (e) => {
  // Não cria se clicou em botões ou links interativos
  if (e.target.tagName === 'BUTTON' || e.target.closest('.envelope-container') || e.target.closest('.music-player-wrapper')) {
    return;
  }
  explodirCoracoes(e.clientX, e.clientY, 10);
});

function explodirCoracoes(x, y, quantidade) {
  const cores = ['#a855f7', '#f43f5e', '#e11d48', '#ec4899', '#ff85a2'];
  const emojis = ['💜', '💖', '💕', '🌸', '✨'];
  
  for (let i = 0; i < quantidade; i++) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('click-sparkle');
    
    // Escolhe aleatoriamente se é emoji ou círculo colorido
    if (Math.random() > 0.4) {
      sparkle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      sparkle.style.fontSize = (Math.random() * 0.8 + 0.6) + 'rem';
    } else {
      sparkle.style.width = sparkle.style.height = (Math.random() * 8 + 4) + 'px';
      sparkle.style.borderRadius = '50%';
      sparkle.style.background = cores[Math.floor(Math.random() * cores.length)];
      sparkle.style.boxShadow = '0 0 8px ' + sparkle.style.background;
    }
    
    // Direção e distância randômicas
    const angulo = Math.random() * Math.PI * 2;
    const distancia = Math.random() * 80 + 30;
    const tx = Math.cos(angulo) * distancia + 'px';
    const ty = Math.sin(angulo) * distancia + 'px';
    
    sparkle.style.setProperty('--tx', tx);
    sparkle.style.setProperty('--ty', ty);
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
      sparkle.remove();
    }, 800);
  }
}

// ==========================================
// 9. NAVEGAÇÃO PARA O JARDIM
// ==========================================
function irParaOJardim() {
  const pagina2 = document.getElementById('pagina2');
  pagina2.style.opacity = 0;
  
  // Explosão final de partículas de romance
  explodirCoracoes(window.innerWidth / 2, window.innerHeight / 2, 35);
  
  setTimeout(() => {
    window.location.href = 'jardim.html';
  }, 1000);
}

// ==========================================
// 10. CARD DE MOTIVOS (GERADOR INTERATIVO)
// ==========================================
const motivos = [
  "O seu abraço que encaixa perfeitamente no meu e faz qualquer dia ruim sumir... 🫂💜",
  "A forma como você ri das minhas piadas bobas, mesmo quando elas não têm graça! 😂✨",
  "O brilho dos seus olhos que me guia e me acalma nas horas mais difíceis. 🥺💖",
  "A sua força e a sua determinação que me inspiram a ser alguém melhor todos os dias. 👑💪",
  "O seu carinho espontâneo e o seu beijo que tem sabor de paz e de lar. 💋🏠",
  "A nossa cumplicidade inexplicável, como se nossas almas já se conhecessem de outras vidas. ♾️👩‍❤️‍👨",
  "O seu jeitinho único de falar e as suas manias fofas das quais sou completamente apaixonado. 💜",
  "Você ser a minha melhor amiga, minha confidente e o meu grande amor, tudo em uma só pessoa! 🌸👫",
  "A calmaria sem tamanho que você traz para a minha mente quando o mundo lá fora está um caos. 🌊😌",
  "Como o tempo voa e tudo se torna incrivelmente mágico quando estou com você. ⏳✨",
  "Os planos e os sonhos lindos que estamos construindo juntos para o nosso futuro. 🏡🗺️",
  "O seu sorriso iluminado, que é e sempre será a minha paisagem favorita de todo o universo. 😁🌟",
  "O simples fato de saber que você existe torna a minha vida infinitamente mais bonita. 🌎💕",
  "A forma doce como você cuida de mim, me fazendo sentir a pessoa mais amada desse mundo. 💜🕊️",
  "Você ser exatamente quem você é: a pessoa mais linda, preciosa e especial que eu já conheci. 🌷👑"
];

let ultimoMotivo = -1;

function gerarMotivo(event) {
  // Gera faíscas ao clicar no botão
  explodirCoracoes(event.clientX, event.clientY, 15);
  
  let indice;
  do {
    indice = Math.floor(Math.random() * motivos.length);
  } while (indice === ultimoMotivo && motivos.length > 1);
  
  ultimoMotivo = indice;
  
  const textoElemento = document.getElementById("reason-text");
  
  // Transição suave de fade-out e fade-in para a revelação do motivo
  textoElemento.style.opacity = 0;
  setTimeout(() => {
    textoElemento.innerText = motivos[indice];
    textoElemento.style.opacity = 1;
  }, 200);
}

// ==========================================
// 11. RASTRO MÁGICO DE PARTÍCULAS NO MOUSE (CURSOR TRAIL)
// ==========================================
let mouseMoveCount = 0;
window.addEventListener('mousemove', (e) => {
  mouseMoveCount++;
  // Dispara a cada 4 frames de movimento para manter o desempenho fluido
  if (mouseMoveCount % 4 === 0) {
    criarSparkleTrail(e.clientX, e.clientY);
  }
});

function criarSparkleTrail(x, y) {
  const sparkle = document.createElement('div');
  sparkle.classList.add('cursor-sparkle');
  
  // Tamanho randômico
  const size = Math.random() * 5 + 3;
  sparkle.style.width = size + 'px';
  sparkle.style.height = size + 'px';
  
  // Cores coordenadas com a paleta romântica profunda
  const cores = ['#a855f7', '#f43f5e', '#ec4899', '#fbcfe8', '#e9d5ff'];
  const corEscolhida = cores[Math.floor(Math.random() * cores.length)];
  
  sparkle.style.color = corEscolhida; // Repassado para o box-shadow em CSS
  sparkle.style.backgroundColor = corEscolhida;
  
  // Rastro levemente disperso ao redor do cursor
  const offsetX = Math.random() * 8 - 4;
  const offsetY = Math.random() * 8 - 4;
  sparkle.style.left = (x + offsetX) + 'px';
  sparkle.style.top = (y + offsetY) + 'px';
  
  document.body.appendChild(sparkle);
  
  // Remove do DOM após 1 segundo (tempo da animação de fade)
  setTimeout(() => {
    sparkle.remove();
  }, 1000);
}
