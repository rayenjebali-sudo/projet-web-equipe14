//page contact.html
let form = document.getElementById("formContact");

if (form != null) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let valide = true;

        let nom=document.getElementById("nom").value.trim();
        let prenom=document.getElementById("prenom").value.trim();
        let email=document.getElementById("email").value.trim();
        let telephone=document.getElementById("telephone").value.trim();
        let date=document.getElementById("dateNaissance").value;
        let moyenne=document.getElementById("moyenne").value;
        let niveau=document.getElementById("niveau").value;
        let message=document.getElementById("message").value.trim();

        let genre="";
        if (document.getElementById("genre-femme").checked){
             genre="Femme"; 
            }
        if (document.getElementById("genre-homme").checked){ 
            genre="Homme"; 
        }

        let cases=document.getElementsByName("interets");
        let interets="";
        for (let i = 0; i < cases.length; i++) {
            if (cases[i].checked){ 
                interets=interets+cases[i].value+" "; 
            }
        }

        let erreurs=document.getElementsByClassName("erreur");
        for (let i = 0; i < erreurs.length; i++) {
            erreurs[i].textContent="";
        }

        if (nom=="") {
            document.getElementById("erreurNom").textContent="Nom obligatoire";
            valide = false;
        }
        if (prenom=="") {
            document.getElementById("erreurPrenom").textContent="Prénom obligatoire";
            valide=false;
        }
        if (!email.includes("@")|| !email.includes(".")) {
            document.getElementById("erreurEmail").textContent="E-mail invalide";
            valide=false;
        }
        if (telephone.length!=8 || isNaN(telephone)) {
            document.getElementById("erreurTelephone").textContent="8 chiffres";
            valide=false;
        }
        if (date=="") {
            document.getElementById("erreurDate").textContent="Date obligatoire";
            valide=false;
        }
        if (moyenne!="" && (moyenne<0 || moyenne>20)) {
            document.getElementById("erreurMoyenne").textContent = "Entre 0 et 20";
            valide = false;
        }
        if (genre=="") {
            document.getElementById("erreurGenre").textContent="Choisis un genre";
            valide=false;
        }
        if (interets=="") {
            document.getElementById("erreurInterets").textContent = "Choisis au moins un";
            valide = false;
        }
        if (message.length<10 || message.length>300) {
            document.getElementById("erreurMessage").textContent="Entre 10 et 300 caractères";
            valide=false;
        }

        if (valide) {
             alert("Message envoyé !");
            form.reset();
        }
    });
}
let boutonApp = document.createElement("button");
boutonApp.textContent = "📲 Télécharger l'application";
document.querySelector("header").appendChild(boutonApp);