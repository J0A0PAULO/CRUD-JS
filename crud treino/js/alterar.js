const inputAlterar = document.querySelector('.InputAlterar');
const idParametro = new URLSearchParams(window.location.search);
const id = idParametro.get('id');
console.log(id);

document.addEventListener('click', (e) => {
  const el = e.target;
  if (el.classList.contains('bnt-alterar')) {
    if (!isNaN(inputAlterar.value)) return;
    if (inputAlterar.value === '') return;
    const valorAlterar = inputValor(inputAlterar);
    const vetorLocalStorage = pegarVetor();
    vetorLocalStorage[id] = valorAlterar;
    const valorAlteradoJSON = JSON.stringify(vetorLocalStorage);
    localStorage.setItem('itens', valorAlteradoJSON);
    window.location.href = './lista.html';
    console.log(valorAlterar);
  }
});
