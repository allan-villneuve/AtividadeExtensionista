// Jogo de perguntas e respostas sobre segurança digital
const questions = [
  {
    q: "Qual é a prática mais segura ao criar senhas?",
    choices: ["Usar datas de aniversário fáceis de lembrar", "Usar senhas longas e únicas para cada serviço", "Reutilizar a mesma senha em vários sites", "Anotar todas as senhas em papéis visíveis"],
    correct: 1
  },
  {
    q: "O que é phishing?",
    choices: ["Um tipo de ataque com mensagens falsas para roubar informações", "Proteção extra para senhas", "Atualização automática de software", "Criptografia de mensagens"],
    correct: 0
  },
  {
    q: "Se receber uma mensagem pedindo seus dados bancários, o que fazer?",
    choices: ["Enviar os dados por mensagem", "Bloquear e denunciar, e contatar a instituição por canais oficiais", "Compartilhar com amigos", "Clicar em qualquer link para ver do que se trata"],
    correct: 1
  },
  {
    q: "Qual atitude ajuda a combater fake news?",
    choices: ["Compartilhar sem checar", "Confiar só em mensagens de grupos", "Verificar a fonte e checar em sites confiáveis", "Ler apenas o título"],
    correct: 2
  },
  {
    q: "O que é cyberbullying?",
    choices: ["Uma forma de elogio online", "Insultos, humilhação ou perseguição feitos pela internet", "Atualização de segurança", "Nome de um aplicativo"],
    correct: 1
  },
  {
    q: "Por que manter o sistema e aplicativos atualizados é importante?",
    choices: ["Porque ocupa espaço", "Para ganhar recursos estéticos apenas", "Para corrigir falhas de segurança e reduzir riscos", "Para deixar o aparelho mais lento"],
    correct: 2
  },
  {
    q: "O que é autenticação de dois fatores (2FA)?",
    choices: ["Usar duas senhas iguais", "Uma forma de segurança que exige algo que você sabe e algo que você tem", "Enviar e-mail para confirmar tudo", "Compartilhar senha com amigo"],
    correct: 1
  },
  {
    q: "É seguro conectar-se à rede Wi‑Fi pública sem cuidado?",
    choices: ["Sim, sempre", "Não — é preciso cuidado e, se possível, usar VPN ou evitar transações sensíveis", "Sim, se for de um café", "Somente à noite"],
    correct: 1
  }
];

let state = {
  currentIndex: 0,
  score: 0,
  shuffled: []
};

const startBtn = document.getElementById('startBtn');
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const questionBox = document.getElementById('questionBox');
const answersDiv = document.getElementById('answers');
const scoreDiv = document.getElementById('score');
const nextBtn = document.getElementById('nextBtn');
const quitBtn = document.getElementById('quitBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const playerInfo = document.getElementById('playerInfo');
const playerNameInput = document.getElementById('playerName');
const finalMessage = document.getElementById('finalMessage');
const finalScore = document.getElementById('finalScore');
const downloadReportBtn = document.getElementById('downloadReportBtn');

function shuffleArray(arr){
  const copy = arr.map((v,i)=> ({v,i}));
  for(let i=copy.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy.map(x=>x.v);
}

function startGame(){
  state.shuffled = shuffleArray(questions);
  state.currentIndex = 0;
  state.score = 0;
  playerInfo.textContent = 'Jogador: ' + (playerNameInput.value.trim() || '—');
  scoreDiv.textContent = 'Pontos: 0';
  startScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  showQuestion();
}

function showQuestion(){
  const q = state.shuffled[state.currentIndex];
  questionBox.textContent = (state.currentIndex+1) + '. ' + q.q;
  answersDiv.innerHTML = '';
  q.choices.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = c;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    answersDiv.appendChild(btn);
  });
  nextBtn.classList.add('hidden');
}

function selectAnswer(choiceIndex, btn){
  const q = state.shuffled[state.currentIndex];
  const buttons = Array.from(answersDiv.children);
  buttons.forEach(b => b.disabled = true);
  if(choiceIndex === q.correct){
    btn.classList.add('correct');
    state.score += 10;
    scoreDiv.textContent = 'Pontos: ' + state.score;
  } else {
    btn.classList.add('wrong');
    // highlight correct
    buttons[q.correct].classList.add('correct');
  }
  nextBtn.classList.remove('hidden');
}

function nextQuestion(){
  state.currentIndex++;
  if(state.currentIndex >= state.shuffled.length){
    endGame();
  } else {
    showQuestion();
  }
}

function endGame(){
  gameScreen.classList.add('hidden');
  endScreen.classList.remove('hidden');
  finalScore.textContent = 'Pontuação final: ' + state.score + ' / ' + (questions.length*10);
  if(state.score === questions.length*10){
    finalMessage.textContent = 'Excelente! Você acertou todas as perguntas.';
  } else if(state.score >= (questions.length*10)*0.6){
    finalMessage.textContent = 'Bom trabalho! Você demonstrou bom conhecimento.';
  } else {
    finalMessage.textContent = 'Continue estudando — segurança digital é essencial!';
  }
}

function playAgain(){
  startScreen.classList.remove('hidden');
  gameScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
}

function quitGame(){
  if(confirm('Deseja mesmo sair do jogo?')){
    playAgain();
  }
}

function generateReportHtml(){
  const player = playerNameInput.value.trim() || '—';
  const report = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"/><title>Relatório - Jogo Segurança Digital</title></head><body><h1>Relatório do Jogo</h1><p>Jogador: ${player}</p><p>Pontuação final: ${state.score} / ${questions.length*10}</p><p>Data: ${new Date().toLocaleString()}</p></body></html>`;
  return report;
}

function downloadReport(){
  const content = generateReportHtml();
  const blob = new Blob([content], {type: 'text/html'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'relatorio_jogo_seguranca_digital.html';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', nextQuestion);
quitBtn.addEventListener('click', quitGame);
playAgainBtn.addEventListener('click', playAgain);
downloadReportBtn.addEventListener('click', downloadReport);
