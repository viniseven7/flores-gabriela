// --- VARIÁVEIS PARA O RASTRO DE CORAÇÃO ---
let lastX = window.innerWidth / 2;
let lastY = window.innerHeight / 2;

// --- FUNÇÃO PARA CRIAR E ANIMAR OS VAGALUMES ---
const numFireflies = 20;
for (let i = 0; i < numFireflies; i++) {
  const firefly = document.createElement("div");
  firefly.classList.add("firefly");
  firefly.style.top = Math.random() * window.innerHeight + "px";
  firefly.style.left = Math.random() * window.innerWidth + "px";
  firefly.style.animationDuration = (10 + Math.random() * 6) + "s";
  document.body.appendChild(firefly);
}

// --- INTERAÇÃO DAS FLORES (CLIQUE/TECLA) ---
const flowers = document.querySelectorAll(".flower");

flowers.forEach(flower => {
  const toggleOpen = (event) => {
    if (event.target.closest('.heart-trail')) return; 
    flower.classList.toggle('open'); 
  };
  
  flower.addEventListener('click', toggleOpen);
  
  flower.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); 
      toggleOpen(event); 
    }
  });
});


// --- EFEITO DE RASTRO DE CORAÇÕES (CORREÇÃO PARA CONTINUIDADE) ---
const createHeartTrail = (x, y) => {
    const heart = document.createElement("div");
    heart.classList.add("heart-trail");
    
    // Posiciona o coração no centro da área de toque/mouse
    heart.style.left = `${x - 7.5}px`; 
    heart.style.top = `${y - 7.5}px`; 
    
    document.body.appendChild(heart);
    
    // Remove o coração após a animação (1.5s, conforme o CSS)
    setTimeout(() => {
        heart.remove();
    }, 1500); 
}

// 1. ATUALIZA A POSIÇÃO DO MOUSE/TOQUE
const updatePosition = (x, y) => {
    lastX = x;
    lastY = y;
}

document.addEventListener('mousemove', (event) => {
    updatePosition(event.clientX, event.clientY);
});

document.addEventListener('touchmove', (event) => {
    event.preventDefault(); 
    const touch = event.touches[0];
    updatePosition(touch.clientX, touch.clientY);
});

// 2. EMITE OS CORAÇÕES CONTINUAMENTE (NOVO)
// Cria um coração a cada 100 milissegundos na última posição conhecida
setInterval(() => {
    createHeartTrail(lastX, lastY);
}, 100);