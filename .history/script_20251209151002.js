document.addEventListener('DOMContentLoaded', () => {
    // 💡 Définition des citations (maintenue)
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
            text: `"L'Éternel est ma force et mon bouclier ; en lui mon cœur se confie, et je suis secouru. Mon cœur exulte et je le loue par mes chants."`,
            image: "images/Jour8.png"
        },
        
        {
            type: "Parole Divine",
            text: `"Ta parole est une lampe à mes pieds et une lumière sur mon sentier, éclairant chaque pas pour que je marche avec assurance et sans trébucher."`,
            image: "images/Jour9.png"
        },
        {
            type: "Parole Divine",
            text: `"Ta parole est une lampe à mes pieds et une lumière sur mon sentier, éclairant chaque pas pour que je marche avec assurance et sans trébucher."`,
            image: "images/Jour10.png"
        }
    ];

    let currentCitationIndex = 0;
    const citationContainer = document.querySelector('.citation-display-container');
    const nextCitationBtn = document.getElementById('next-citation-btn');

    /**
     * Gère l'affichage avec une transition en douceur.
     * @param {Object} citation - L'objet citation à afficher.
     */
    function displayCitation(citation) {
        const newCard = document.createElement('div');
        newCard.className = 'citation-card';
        // On utilise directement l'image de la citation
        newCard.innerHTML = `
            <img src="${citation.image}" alt="${citation.type} : ${citation.text.substring(0, 50).replace(/"/g, '')}..." loading="lazy" />
        `;

        // Retire la classe 'active' de l'ancienne carte
        const currentCard = citationContainer.querySelector('.citation-card.active');
        if (currentCard) {
            currentCard.classList.remove('active');
            // Attend la fin de la transition CSS (0.8s) avant de retirer l'élément du DOM
            setTimeout(() => {
                currentCard.remove();
            }, 800); 
        }

        // Ajoute la nouvelle carte et active la transition
        citationContainer.appendChild(newCard);
        // Utilisation de requestAnimationFrame pour s'assurer que l'élément est dans le DOM avant d'appliquer la classe 'active'
        requestAnimationFrame(() => {
             requestAnimationFrame(() => {
                newCard.classList.add('active');
            });
        });
    }

    /**
     * Passe à la citation suivante.
     */
    function nextCitation() {
        // Désactive le bouton pendant la transition pour éviter les clics multiples
        nextCitationBtn.disabled = true;
        
        currentCitationIndex = (currentCitationIndex + 1) % citations.length;
        displayCitation(citations[currentCitationIndex]);

        // Réactive le bouton après la fin de la transition (1s pour plus de sécurité)
        setTimeout(() => {
            nextCitationBtn.disabled = false;
        }, 1000);
    }

    // Affiche la première citation au chargement de la page
    displayCitation(citations[currentCitationIndex]);

    // Événement pour le bouton "Prochaine Parole"
    nextCitationBtn.addEventListener('click', nextCitation);

    // Ajout de la navigation au clavier (flèche droite)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && !nextCitationBtn.disabled) {
            nextCitation();
        }
    });


    // 📧 Gestion du formulaire de contact (Formspree)
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitButton = form.querySelector('.submit-button');


    form.addEventListener("submit", async function(e) {
        e.preventDefault();
        const data = new FormData(form);

        // Préparation et désactivation du bouton
        submitButton.textContent = 'Envoi en cours...';
        submitButton.disabled = true;
        formStatus.classList.add('hidden'); // Masque le statut précédent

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
                form.reset(); 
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
        } finally {
            // Réactivation et restauration du bouton
            submitButton.textContent = 'Envoyer le Message 🚀';
            submitButton.disabled = false;
            // Assure que le message d'état est visible
            formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
});