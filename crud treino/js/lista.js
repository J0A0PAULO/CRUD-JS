const exibirLista = document.querySelector('.lista ul');

document.addEventListener('click', (e) => {
  const el = e.target;
  if (el.classList.contains('deletar')) {
    console.log(el);
    const id = el.dataset.id;
    const itemVetor = pegarVetor();
    itemVetor.splice(id, 1);
    const itemVetorJSON = JSON.stringify(itemVetor);
    localStorage.setItem('itens', itemVetorJSON);
    el.closest('li').remove();
    console.log(id);
  }
});


carregarLista(exibirLista);

