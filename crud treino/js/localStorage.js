
const salvarDados = (item, contador) => {
  try {
    const pegarDadosLocalStorage = localStorage.getItem('itens');
    let vetorItens = JSON.parse(pegarDadosLocalStorage);
    if (pegarDadosLocalStorage === null) vetorItens = [];
    vetorItens.push(item);
    const vetorItensJSON = JSON.stringify(vetorItens);
    localStorage.setItem('itens', vetorItensJSON);
    console.log(localStorage.getItem('itens'));
  } catch (error) {
    console.error('ERRO AO SALVAR DADOS');
    return []
  }
}

const pegarVetor = () => {
  try {
    const pegarVetorLocalStorage = localStorage.getItem('itens');
    let vetorLocalStorage = JSON.parse(pegarVetorLocalStorage);
    if (pegarVetorLocalStorage === null) return [];
    return vetorLocalStorage;
  } catch (error) {
    console.error('NEM UM VETOR ENCONTRADO');
    localStorage.clear();
    return []
  }
}

const carregarLista = (exibir) => {
  const vetor = pegarVetor();
  exibir.innerHTML = '';
  vetor.forEach((item, index) => {
    exibir.innerHTML += `
       <li>
          <p class="p">${item}</p> 
          <a href="./alterar.html?id=${index}">
            <button data-id="${index}" class="alterar">ALTERAR</button>
          </a>
          <button data-id="${index}" class="deletar">DELETAR</button>
        </li>
    `;
  });
}