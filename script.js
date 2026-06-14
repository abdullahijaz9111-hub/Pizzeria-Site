function scrollToMenu() {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('prenotaForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  document.getElementById('messaggio').innerText = `Grazie ${nome}! Ti richiamiamo per confermare la prenotazione.`;
  this.reset();
});