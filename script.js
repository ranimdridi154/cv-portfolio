

let bouton = document.getElementById("themeBtn");

bouton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        bouton.textContent = "Mode clair";
    } else {
        bouton.textContent = "Mode sombre";
    }

});




let topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let nom = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let sujet = document.getElementById("subject").value.trim();

    let message = document.getElementById("message").value.trim();

    let resultat = document.getElementById("formMessage");




    if (nom === "" || email === "" || sujet === "" || message === "") {

        resultat.textContent = "Veuillez remplir tous les champs.";

        resultat.style.color = "red";

    }


    else if (!email.includes("@") || !email.includes(".")) {

        resultat.textContent = "Veuillez saisir une adresse email valide.";

        resultat.style.color = "red";

    }

    
    else {

        resultat.textContent = "Votre formulaire a été validé avec succès !";

        resultat.style.color = "green";

        form.reset();

    }

});
