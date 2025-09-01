// Gera número secreto aleatório entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Contador de tentativas
let tentativas = 0;

// Função chamada ao clicar no botão
function verificar() {
  // Pega o valor digitado no input
  const entrada = document.getElementById("entrada").value;
  const tentativa = parseInt(entrada);
  const mensagem = document.getElementById("mensagem");

  // Incrementa o número de tentativas
  tentativas++;

  // Verifica se acertou ou dá uma dica
  if (tentativa === numeroSecreto) {
    mensagem.innerHTML = `🎉 Parabéns! Você acertou o número <b>${numeroSecreto}</b> em ${tentativas} tentativas.`;
  } else if (tentativa < numeroSecreto) {
    mensagem.innerHTML = "🔼 O número secreto é <b>maior</b>!";
  } else if (tentativa > numeroSecreto) {
    mensagem.innerHTML = "🔽 O número secreto é <b>menor</b>!";
  } else {
    mensagem.innerHTML = "⚠️ Digite um número válido!";
  }
}
verificar()