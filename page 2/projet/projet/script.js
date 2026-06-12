
 let plantes = document.getElementsByClassName("plante");
let fenetre = document.getElementById("fenetre");
let closebtn = document.getElementById("close");
let titredefenetre = document.getElementById("titre-de-fenetre");
let Descriptiondefenetre = document.getElementById("description-de-fenetre");

for (let i = 0; i < plantes.length; i++) {
  plantes[i].onclick = function () {
    titredefenetre.innerHTML = this.getAttribute("data-name");
    Descriptiondefenetre.innerHTML = this.getAttribute("data-description");
    fenetre.style.display = "flex";
  };
}

closebtn.onclick = function () {
  fenetre.style.display = "none";
};
  


  