    const table = document.querySelector('table');
    const form = document.querySelector('form');
//Le on dit programme d'attendre le chargement du html
document.addEventListener('DOMContentLoaded', () => { 
    if (!table || !form) return; 
//parcourrir les lignes de tableau et pour supprimer les lignes en dehors de l'entête
    table.querySelectorAll('tr').forEach(tr => { 
        if (!tr.querySelector('th')) tr.remove()})
            //le navigateur doit creer un 
    const corps = table.querySelector('tbody'); 

    form.addEventListener('submit', evenement => { 
        //eviter le rafraichissement de la page après soumission 
        evenement.preventDefault(); 
        const ligne = document.createElement('tr');
        form.querySelectorAll('input, select, textarea').forEach(champ => {
      if (champ.type === 'submit') return;
       let valeur = champ.value.trim();
            //creer une nouvelle cellule
        const cellule = document.createElement('td');
         cellule.textContent = valeur; 
          ligne.appendChild(cellule);                       
    });
                             
     form.reset();
     form.querySelector('input, select').focus();  
      });
});