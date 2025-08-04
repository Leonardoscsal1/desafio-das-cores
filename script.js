let ranking = []
lerRanking()
const allColors = ["vermelho", "azul", "verde", "amarelo",];
const colorsMap = {
    vermelho: "red",
    amarelo: "yellow",
    verde: "green",
    azul: "blue"
}
let colors = []

const ordenar = (itemA, itemB) => {
  return itemB.pontuacao - itemA.pontuacao
  }

function lerRanking(){
  const localRanking = localStorage.getItem("ranking")
  if(localRanking != null){
    ranking = JSON.parse(localRanking)
  }
}

function salvarRanking(){
  localStorage.setItem("ranking", JSON.stringify(ranking))
}

let nome = ""
let gridSize = 4;
let pontuacao = 0;
let time = 15;
let cor = "";
let tempoInterval = null;

const nomeEl = document.getElementById("nome")
const pontuacaoEl = document.getElementById("pontuacao");
const timeEl = document.getElementById("time");
const corEl = document.getElementById("cor");
const gridEl = document.getElementById("grid");
const resultEl = document.getElementById("result");
const respostaEl = document.getElementById("resposta")

function startGame() {
colors = []  
nome = document.getElementById("nome").value.trim();
  if (!nome) {
    alert("Digite seu nome para jogar!");
    return   
  }
  let elemento = document.getElementById("cor")
  elemento.style.display = "block"
  document.getElementById("pontuacao").style.display = "block"
  document.getElementById("time").style.display = "block"
  document.getElementById("mostrarNome").textContent = `Nome: ${nome}`;
  document.getElementById("nome").style.display = "none"
  document.getElementById("botao").style.display = "none"
  mostrarInfoJogo()

  pontuacao = 0;
  time = 20;
  resultEl.innerHTML = "";
  updatePontuacao();
  updateTempo();
  startTempo();
  generateGrid();
  setNewcor();
}

function startTempo() {
  clearInterval(tempoInterval);
  tempoInterval = setInterval(() => {
    time--;
    updateTempo();
    if (time <= 0) {
      clearInterval(tempoInterval);
      endGame();
    }
  }, 1000);
}

function updatePontuacao() {
  pontuacaoEl.textContent = `Pontuação: ${pontuacao}`;
}

function updateTempo() {
  timeEl.textContent = `Tempo: ${time}s`;
}

function mostrarInfoJogo() {
  document.getElementById("mostrarNome").style.display = "block";
  pontuacaoEl.style.display = "block";
  timeEl.style.display = "block";
  respostaEl.style.display = "block";
  corEl.style.display = "block"

}

function esconderInfoJogo() {
  document.getElementById("mostrarNome").style.display = "none";
  pontuacaoEl.style.display = "none";
  timeEl.style.display = "none";
  respostaEl.style.display = "none";
  corEl.style.display = "none"

}

function imprimirRanking(){
  const rankingList = document.getElementById('ranking-list');
  rankingList.innerHTML = '';
  ranking.sort(ordenar).forEach((item, index) => {
  const li = document.createElement('li');
  li.textContent = `#${index + 1} - ${item.nome} - Pontos: ${item.pontuacao}`;
  rankingList.appendChild(li);
  })
}

function diminuirPontuacao() {
  pontuacao -= 5;
  if (pontuacao < 0) {
    pontuacao = 0;
  }   
}

function setNewcor() {
  cor = colors[Math.floor(Math.random() * colors.length)];
  corEl.textContent = `Clique na cor: ${cor.toUpperCase()}`;
}

function generateGrid() {
  gridEl.innerHTML = "";
  for (let i = 0; i < gridSize * gridSize; i++) {
    const color = allColors[Math.floor(Math.random() * allColors.length)];
    if(!colors.includes(color)) colors.push(color)
    const square = document.createElement("div");
    square.className = "square";
    square.style.backgroundColor = colorsMap[color];
    square.style.borderRadius = "40px"
    square.dataset.color = color;
    square.addEventListener("click", handleClick);
    gridEl.appendChild(square);
  }
}

function handleClick(e) {
  const clickedColor = e.target.dataset.color;
  if (clickedColor === cor) {
    respostaEl.textContent = `Acertou!`;
    pontuacao += 10;
  } else {
    respostaEl.textContent = `Errou!`;
    diminuirPontuacao()
  }
  updatePontuacao();
  generateGrid();
  setNewcor();
}

function endGame() {
    ranking.push({nome, pontuacao});
    salvarRanking()
    imprimirRanking()
    esconderInfoJogo()
    corEl.style.display = "none"
    gridEl.innerHTML = "";
    resultEl.innerHTML = `
      <p><strong>Fim de jogo, ${nome}!</strong></p>
      <p><strong>Sua pontuação foi: ${pontuacao}</strong></p>
      <button onclick="startGame()">Jogar Novamente</button>
    `;
}
imprimirRanking()