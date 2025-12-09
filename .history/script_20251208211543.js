document.addEventListener('DOMContentLoaded', () => {
    // 💡 Gestion de l'affichage des citations
    const citations = [
        {
            type: "Philosophie",
            text: `"La conscience n'est pas ce que l'on possède, mais ce que l'on éveille en offrant le silence à l'écho de l'existence."`,
            image: "images/Jour1.png"
        },
        {
            type: "Philosophie",
            text: `"Le véritable sens de l'action réside dans l'intention pure que l'on y met, faisant de chaque pas une affirmation de notre essence profonde."`,
            image: "images/Jour2.png"
        },
        {
            type: "Philosophie",
            text: `"La peur n'est qu'une illusion projetée par un esprit incertain, mais le courage est la décision de marcher malgré elle vers la lumière de la vérité."`,
            image: "images/Jour3.png"
        },
        {
            type: "Philosophie",
            text: `"Chaque échec est une leçon déguisée, une opportunité offerte par la vie pour ajuster sa trajectoire et bâtir une force intérieure inébranlable."`,
            image: "images/Jour4.png"
        },
        {
            type: "Philosophie",
            text: `"L'acceptation est la clé qui ouvre la porte au changement inévitable de l'existence, permettant à l'âme de s'épanouir dans la fluidité du présent constant."`,
            image: "images/Jour5.png"
        },
        {
            type: "Philosophie",
            text: `"L'humanité est un seul et grand corps où chaque individu est essentiel, et la compassion est le pont qui unit nos cœurs dans l'expérience partagée."`,
            image: "images/Jour6.png"
        },
        {
            type: "Philosophie",
            text: `"La gratitude est le langage du cœur qui transforme l'ordinaire en extraordinaire, et c'est la source la plus simple de la joie authentique et durable."`,
            image: "images/Jour7.png"
        },
        {
            type: "Parole Divine",
            text: `"Ta parole est une lampe à mes pieds et une lumière sur mon sentier, éclairant chaque pas pour que je marche avec assurance et sans trébucher." **Psaume 119:105**`,
            image: "images/Jour9.png"
        }
    ];

    let currentCitationIndex = 0;
    const citationContainer = document.querySelector('.citation-display-container');
    const nextCitationBtn = document.getElementById('next-citation-btn');

    /**
     * Affiche la citation courante.
     * @param {Object} citation - L'objet citation à afficher.
     */
    function displayCitation(citation) {
        // Crée le nouveau contenu (carte)
        const newCard = document.createElement('div');
        newCard.className = 'citation-card';
        newCard.innerHTML = `
            <img src="${citation.image}" alt="${citation.type} - ${citation.text.substring(0, 50)}..." />
        `;

        // Animation de transition
        // 1. Supprime l'ancienne carte avec un fade-out et slide-up
        const currentCard = citationContainer.querySelector('.citation-card.active');
        if (currentCard) {
            currentCard.classList.remove('active');
            // Attend la fin de la transition (0.8s) avant de retirer l'élément
            setTimeout(() => {
                currentCard.remove();
                
                // 2. Ajoute et affiche la nouvelle carte avec un fade-in
                citationContainer.appendChild(newCard);
                // Force le reflow pour que la transition fonctionne
                void newCard.offsetWidth; 
                newCard.classList.add('active');
            }, 800);
        } else {
            // Premier chargement
            citationContainer.appendChild(newCard);
            // Force le reflow pour que la transition fonctionne
            void newCard.offsetWidth; 
            newCard.classList.add('active');
        }
    }

    /**
     * Passe à la citation suivante.
     */
    function nextCitation() {
        currentCitationIndex = (currentCitationIndex + 1) % citations.length;
        displayCitation(citations[currentCitationIndex]);
    }

    // Affiche la première citation au chargement de la page
    displayCitation(citations[currentCitationIndex]);

    // Événement pour le bouton "Prochaine Parole"
    nextCitationBtn.addEventListener('click', nextCitation);

    // 📧 Gestion du formulaire de contact (Formspree)
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    form.addEventListener("submit", async function(e) {
        e.preventDefault();
        const data = new FormData(form);

        // Soumission asynchrone du formulaire
        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            formStatus.classList.remove('hidden', 'success', 'error');

            if (response.ok) {
                // Succès
                formStatus.textContent = "Merci pour votre message ! Il a été envoyé avec succès.";
                formStatus.classList.add('success');
                form.reset(); // Efface le formulaire après succès
            } else {
                // Échec (même si Formspree renvoie une 200, l'API peut retourner un objet d'erreur)
                const responseData = await response.json();
                if (responseData.errors) {
                    formStatus.textContent = "Une erreur est survenue lors de l'envoi. Veuillez vérifier vos informations.";
                } else {
                    formStatus.textContent = "Oups! Il y a eu un problème. Veuillez réessayer.";
                }
                formStatus.classList.add('error');
            }
        } catch (error) {
            // Erreur réseau
            formStatus.classList.remove('hidden', 'success', 'error');
            formStatus.textContent = "Erreur de connexion : impossible d'envoyer le message. Vérifiez votre réseau.";
            formStatus.classList.add('error');
        }
    });
});