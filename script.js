const formulario = document.getElementById('meuFormulario');
const container = document.getElementById('container-formulario');

formulario.addEventListener('submit', function(event) {
    
    event.preventDefault(); 

    container.innerHTML = "<h2>✅ Formulário enviado com sucesso!</h2>";
});