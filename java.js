/* java.js */

// ==========================================
// 1. INICIALIZAÇÃO DA ANIMAÇÃO DE FLORES
// ==========================================
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
  
  // Inicializa o canvas de vaga-lumes
  initFireflies();
};

// ==========================================
// 2. NAVEGAÇÃO DE RETORNO
// ==========================================
function voltarParaScrapbook() {
  document.body.style.opacity = 0;
  document.body.style.transition = 'opacity 1s ease';
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
}

// ==========================================
// 3. CANVAS DE VAGA-LUMES INTERATIVOS
// ==========================================
const fCanvas = document.getElementById('fireflies-canvas');
const fCtx = fCanvas.getContext('2d');

let fireflies = [];
const fireflyCount = 30;

function resizeFirefliesCanvas() {
  fCanvas.width = window.innerWidth;
  fCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFirefliesCanvas);
resizeFirefliesCanvas();

class Firefly {
  constructor() {
    this.reset();
    // Inicializa em uma posição aleatória na tela
    this.x = Math.random() * fCanvas.width;
    this.y = Math.random() * fCanvas.height;
  }
  
  reset() {
    this.x = Math.random() * fCanvas.width;
    this.y = fCanvas.height + 20; // Inicia um pouco abaixo
    this.size = Math.random() * 3 + 1.5;
    this.speedX = Math.random() * 0.8 - 0.4;
    this.speedY = Math.random() * -0.6 - 0.2; // Sobe
    this.angle = Math.random() * Math.PI * 2;
    this.angleSpeed = Math.random() * 0.02 - 0.01;
    this.waveAmplitude = Math.random() * 0.8 + 0.2;
    this.alpha = Math.random() * 0.6 + 0.2;
    this.fadeSpeed = Math.random() * 0.003 + 0.001;
    // Vaga-lumes são principalmente verde-amarelados brilhantes ou lilás mágicos
    this.color = Math.random() > 0.4 ? 'rgba(234, 179, 8, ' : 'rgba(168, 85, 247, '; 
  }
  
  update() {
    this.angle += this.angleSpeed;
    this.x += this.speedX + Math.sin(this.angle) * this.waveAmplitude;
    this.y += this.speedY;
    
    // Oscilação do brilho
    this.alpha += (Math.random() * 0.06 - 0.03);
    if (this.alpha < 0.1) this.alpha = 0.1;
    if (this.alpha > 0.8) this.alpha = 0.8;
    
    // Limites de tela
    if (this.y < -10 || this.x < -10 || this.x > fCanvas.width + 10) {
      this.reset();
    }
  }
  
  draw() {
    fCtx.save();
    fCtx.beginPath();
    fCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    fCtx.fillStyle = this.color + this.alpha + ')';
    
    // Efeito de brilho neon (glow)
    fCtx.shadowBlur = this.size * 4;
    fCtx.shadowColor = this.color.replace('rgba', 'rgb').split(',').slice(0, 3).join(',') + ')';
    
    fCtx.fill();
    fCtx.restore();
  }
}

function initFireflies() {
  for (let i = 0; i < fireflyCount; i++) {
    fireflies.push(new Firefly());
  }
  animateFireflies();
}

function animateFireflies() {
  fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);
  fireflies.forEach(f => {
    f.update();
    f.draw();
  });
  requestAnimationFrame(animateFireflies);
}

// 3.1 Geração de vaga-lumes interativos no movimento do mouse
window.addEventListener('mousemove', (e) => {
  if (Math.random() > 0.85 && fireflies.length < 55) {
    const customFly = new Firefly();
    customFly.x = e.clientX;
    customFly.y = e.clientY;
    customFly.speedY = Math.random() * -0.4 - 0.1;
    customFly.alpha = 0.7;
    fireflies.push(customFly);
    
    // Limita o máximo para não travar a CPU
    if (fireflies.length > 50) {
      fireflies.shift();
    }
  }
});

// 3.2 Toques em telas mobile
window.addEventListener('touchmove', (e) => {
  if (Math.random() > 0.85 && fireflies.length < 55) {
    const touch = e.touches[0];
    const customFly = new Firefly();
    customFly.x = touch.clientX;
    customFly.y = touch.clientY;
    customFly.speedY = Math.random() * -0.4 - 0.1;
    customFly.alpha = 0.7;
    fireflies.push(customFly);
    
    if (fireflies.length > 50) {
      fireflies.shift();
    }
  }
});
