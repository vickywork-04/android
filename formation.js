document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Capitalize name fields
    function capitalizeWords(str) {
        return str
            .toLowerCase()
            .split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    }

    const nom = capitalizeWords(document.getElementById("nom").value);
    const postnom = capitalizeWords(document.getElementById("postnom").value);
    const prenom = capitalizeWords(document.getElementById("prenom").value);
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    // Prepare data
    const formData = new FormData();
    formData.append("nom", nom);
    formData.append("postnom", postnom);
    formData.append("prenom", prenom);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("message", message);

    // Send data using Formspree
    fetch("https://formspree.io/f/xblgrneq", {
        method: "POST",
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error("Erreur de requête");
        return response.json();
    })
    .then(data => {
        //  Show classic alert message
        alert("Merci beaucoup pour votre intérêt. Un membre de notre équipe vous contactera pour  plus amples informations.");

        // Reset form
        document.getElementById("contact-form").reset();
    })
    .catch(error => {
        console.error("Erreur d'envoi du message", error);
        alert("Une erreur s'est produite. Veuillez réessayer.");
    });
});
