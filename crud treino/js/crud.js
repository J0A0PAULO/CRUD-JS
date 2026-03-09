const item = document.querySelector('.item');
const vetorItens = pegarVetor();
let contador = vetorItens.length;


const inputValor = (item) => {
  const valorINput = item.value;
  return valorINput;
};

const limparInput = (input) => {
  input.value = '';
}

document.addEventListener('click', (event) => {
  const el = event.target;
  if (el.classList.contains('enviar')) {
    if (!isNaN(item.value)) return;
    if (item.value === '') return;
    const valorItem = inputValor(item);
    salvarDados(valorItem, contador++);
    console.log(contador);
    location.href = './lista.html';
  }
});
