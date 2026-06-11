// Listas para armazenar os múltiplos elementos da fazenda
let animais = [];
let patos = [];
let arvores = [];

function setup() {
  createCanvas(800, 600);
  
  // 1. Criar as árvores frutíferas (X, Y, tipo de fruta)
  arvores.push(new ArvoreFrutifera(100, 150, '🍎'));
  arvores.push(new ArvoreFrutifera(220, 130, '🍊'));
  arvores.push(new ArvoreFrutifera(150, 250, '🍎'));
  
  // 2. Criar os animais da fazenda (X, Y, emoji correspondente)
  animais.push(new AnimalFazenda(400, 300, '🐄'));
  animais.push(new AnimalFazenda(500, 350, '🐖'));
  animais.push(new AnimalFazenda(450, 450, '🐑'));
  animais.push(new AnimalFazenda(600, 400, '🐓'));
  
  // 3. Criar os patos para o rio (X, Y)
  patos.push(new PatoRio(50, 480));
  patos.push(new PatoRio(180, 520));
  patos.push(new PatoRio(280, 490));
}

function draw() {
  desenharCenario();
  
  // Exibir e atualizar as árvores
  for (let av of arvores) {
    av.exibir();
  }
  
  // Exibir e movimentar os animais
  for (let an of animais) {
    an.mover();
    an.exibir();
  }
  
  // Exibir e movimentar os patos no rio
  for (let p of patos) {
    p.nadar();
    p.exibir();
  }
}

// --- FUNÇÃO PARA DESENHAR O CENÁRIO (Fundo, Pasto e Rio) ---
function desenharCenario() {
  background('#7ed321'); // Pasto verdejante
  
  // Desenhar o Rio na parte inferior esquerda
  noStroke();
  fill('#4a90e2');
  // Formato fluido para o rio usando beginShape
  beginShape();
  vertex(0, 400);
  bezierVertex(150, 420, 200, 500, 400, 600);
  vertex(0, 600);
  endShape(CLOSE);
  
  // Cerca da Fazenda (Linhas simples para ambientação)
  stroke('#8b572a');
  strokeWeight(4);
  line(350, 200, 800, 200);
  line(350, 220, 800, 220);
  for (let x = 360; x <= 800; x += 40) {
    line(x, 190, x, 240); // Troncos verticais da cerca
  }
}

// --- CLASSE: ÁRVORES FRUTÍFERAS ---
class ArvoreFrutifera {
  constructor(x, y, fruta) {
    this.x = x;
    this.y = y;
    this.fruta = fruta; // Emoji da fruta
  }
  
  exibir() {
    noStroke();
    // Tronco
    fill('#5c3a21');
    rect(this.x - 10, this.y, 20, 50);
    // Copa da árvore
    fill('#2e7d32');
    ellipse(this.x, this.y - 20, 70, 70);
    
    // Frutas (renderizadas como emojis para facilitar)
    textSize(16);
    textAlign(CENTER, CENTER);
    text(this.fruta, this.x - 15, this.y - 30);
    text(this.fruta, this.x + 15, this.y - 15);
    text(this.fruta, this.x, this.y - 40);
  }
}

// --- CLASSE: ANIMAIS DA FAZENDA ---
class AnimalFazenda {
  constructor(x, y, emoji) {
    this.x = x;
    this.y = y;
    this.emoji = emoji;
    this.velocidadeX = random(-0.5, 0.5);
    this.velocidadeY = random(-0.5, 0.5);
  }
  
  mover() {
    // Movimento aleatório simulando pastoreio
    this.x += this.velocidadeX;
    this.y += this.velocidadeY;
    
    // Mudar de direção de vez em quando
    if (random(1) < 0.02) {
      this.velocidadeX = random(-0.5, 0.5);
      this.velocidadeY = random(-0.5, 0.5);
    }
    
    // Prender os animais dentro da área do pasto (não ir para o rio ou sumir)
    this.x = constrain(this.x, 380, 760);
    this.y = constrain(this.y, 240, 560);
  }
  
  exibir() {
    textSize(35);
    textAlign(CENTER, CENTER);
    text(this.emoji, this.x, this.y);
  }
}

// --- CLASSE: PATOS NO RIO ---
class PatoRio {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.velocidadeX = random(0.3, 0.8);
  }
  
  nadar() {
    this.x += this.velocidadeX;
    
    // Se o pato sair da margem do rio, ele volta para o início
    if (this.x > 320) {
      this.x = -20;
    }
  }
  
  exibir() {
    textSize(24);
    textAlign(CENTER, CENTER);
    text('🦆', this.x, this.y);
  }
}