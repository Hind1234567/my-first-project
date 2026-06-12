function envoyer() {
    let nom = document.getElementById("nom").value.trim();
    let prenom = document.getElementById("prenom").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = document.getElementById("age").value;
    let message = document.getElementById("message").value.trim();

    // vérification des champs obligatoires
    if (nom === "" || prenom === "" || email === "" || age === "" || message === "") {
        alert("Erreur : remplissez tous les champs indiqués d'une étoile *");
        return;
    }

    // catégorie d'âge 
    let categorie = "adulte";
    let a = parseInt(age);

    if (a < 13) {
        categorie = "enfant";
    } else if (a < 25) {
        categorie = "jeune";
    }

    // message de succès
    alert(
        "Merci " + prenom + " " + nom +
        "\nVotre message a bien été reçu" +
        "\nCatégorie d'âge : " + categorie
    );
}