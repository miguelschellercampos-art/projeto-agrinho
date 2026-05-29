// Botão Saiba Mais
document.getElementById('btnSaibaMais').addEventListener('click', () => {
    alert('Obrigado por se interessar pelo Agro Forte! Explore nossas seções para saber mais.');
});

// Formulário de contato
const form = document.getElementById('formContato');
const resposta = document.getElementById('resposta');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    resposta.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
    resposta.style.color = '#2e7d32';

    // Limpa o formulário
    form.reset();
});