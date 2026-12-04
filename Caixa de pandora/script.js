const MAX_TENTATIVAS = 7;
let numeroSecreto;
let tentativas;

const cofre          = document.getElementById('cofre');
const input          = document.getElementById('palpite');
const btnTentar      = document.getElementById('btnTentar');
const btnReiniciar   = document.getElementById('btnReiniciar');
const mensagem       = document.getElementById('mensagem');
const contador       = document.getElementById('contador');
const overview       = document.getElementById('overview');
const textoTentativas = document.getElementById('textoTentativas');
const btnJogarNovamente = document.getElementById('btnJogarNovamente');

function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 50) + 1; // 1 a 50
  tentativas = 0;

  cofre.textContent = '🪎';
  cofre.classList.remove('desbloqueado', 'tremendo');
  input.value = '';
  input.disabled = false;
  btnTentar.disabled = false;
  mensagem.textContent = '';
  mensagem.className = '';
  contador.innerHTML = `Tentativas restantes: <strong>${MAX_TENTATIVAS}</strong>`;
}

function verificarPalpite() {
  const valor = parseInt(input.value);

  if (isNaN(valor) || valor < 1 || valor > 50) {
    mensagem.textContent = ' Digite um número entre 1 e 50!';
    mensagem.className = 'alerta';
    return;
  }

  tentativas++;
  const restantes = MAX_TENTATIVAS - tentativas;

  if (valor === numeroSecreto) {
    cofre.textContent = '🪎';
    cofre.classList.add('desbloqueado');
    mensagem.textContent = ' Você acertou!';
    input.disabled = true;
    btnTentar.disabled = true;
    textoTentativas.textContent = `Você descobriu a senha em ${tentativas} tentativa(s)!`;
    setTimeout(() => overview.classList.add('ativo'), 500);
    return;
  }

  cofre.classList.add('tremendo');
  setTimeout(() => cofre.classList.remove('tremendo'), 300);

  mensagem.textContent = valor < numeroSecreto ? 'A senha é MAIOR!' : 'A senha é MENOR!';
  mensagem.className = '';

  if (restantes === 2) {
    contador.innerHTML = `<span class="alerta"> CUIDADO! Restam apenas 2 tentativas!</span>`;
  } else if (restantes > 0) {
    contador.innerHTML = `Tentativas restantes: <strong>${restantes}</strong>`;
  }

  if (tentativas >= MAX_TENTATIVAS) {
    input.disabled = true;
    btnTentar.disabled = true;
    mensagem.textContent = ` Suas tentativas acabaram! A senha era ${numeroSecreto}.`;
    mensagem.className = 'alerta';
    contador.innerHTML = `Tentativas restantes: <strong>0</strong>`;
  }

  input.value = '';
  input.focus();
}

btnTentar.addEventListener('click', verificarPalpite);
btnReiniciar.addEventListener('click', iniciarJogo);

input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') verificarPalpite();
});

btnJogarNovamente.addEventListener('click', () => {
  overview.classList.remove('ativo');
  iniciarJogo();
});

iniciarJogo();