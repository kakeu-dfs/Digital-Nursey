    const table = document.querySelector('table');
    const form = document.querySelector('form');

document.addEventListener('DOMContentLoaded', () => { 
    if (!table || !form) return; 

    table.querySelectorAll('tr').forEach(tr => { 
        if (!tr.querySelector('th')) tr.remove()})
            //le navigateur doit creer un 
    const corps = table.querySelector('tbody'); 

    form.addEventListener('submit', evenement => { 
        evenement.preventDefault(); 
        const ligne = document.createElement('tr');
        form.querySelectorAll('input, select, textarea').forEach(champ => {
      if (champ.type === 'submit' || champ.type === 'button') return;
       let valeur = champ.value.trim();
            
        const cellule = document.createElement('td');
         cellule.textContent = valeur; 
          ligne.appendChild(cellule);                       
    });
    corps.appendChild(ligne);                         
     form.reset();
     form.querySelector('input, select').focus();  
      });
});