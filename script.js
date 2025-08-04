
const container = document.querySelector('.container');
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
    event.preventDefault(); // Prevent form submission  
    const altura = Number(document.querySelector('#altura').value.replace(',', '.'));
    const peso = Number(document.querySelector('#peso').value.replace(',', '.'));
    const imc = peso / (altura * altura);
    const resultado = document.createElement('p');  
    resultado.textContent = `Seu IMC é: ${imc.toFixed(2)}`;
    container.appendChild(resultado);
    return console.log(altura, peso)
});
