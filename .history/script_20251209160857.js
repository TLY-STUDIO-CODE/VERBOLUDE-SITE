// ==================== DONNÉES DES CITATIONS ====================
// Tableau des 10 citations avec leurs informations
const citationsData = [
    {
        type: "Philosophie",
        text: "La conscience n'est pas ce que l'on possède, mais ce que l'on éveille en offrant le silence à l'écho de l'existence.",
        image: "Jour1.png"
    },
    {
        type: "Philosophie",
        text: "Le véritable sens de l'action réside dans l'intention pure que l'on y met, faisant de chaque pas une affirmation de notre essence profonde.",
        image: "Jour2.png"
    },
    {
        type: "Philosophie",
        text: "La peur n'est qu'une illusion projetée par un esprit incertain, mais le courage est la décision de marcher malgré elle vers la lumière de la vérité.",
        image: "Jour3.png"
    },
    {
        type: "Philosophie",
        text: "Chaque échec est une leçon déguisée, une opportunité offerte par la vie pour ajuster sa trajectoire et bâtir une force intérieure inébranlable.",
        image: "Jour4.png"
    },
    {
        type: "Philosophie",
        text: "L'acceptation est la clé qui ouvre la porte au changement inévitable de l'existence, permettant à l'âme de s'épanouir dans la fluidité du présent constant.",
        image: "Jour5.png"
    },
    {
        type: "Philosophie",
        text: "L'humanité est un seul et grand corps où chaque individu est essentiel, et la compassion est le pont qui unit nos cœurs dans l'expérience partagée.",
        image: "Jour6.png"
    },
    {
        type: "Philosophie",
        text: "La gratitude est le langage du cœur qui transforme l'ordinaire en extraordinaire, et c'est la source la plus simple de la joie authentique et durable.",
        image: "Jour7.png"
    },
    {
        type: "Parole",
        text: "L'Éternel est ma force et mon bouclier ; en lui mon cœur se confie, et je suis secouru. Mon cœur exulte et je le loue par mes chants.",
        source: "Psaume 28:7",
        image: "Jour8.png"
    },
    {
        type: "Parole",
        text: "Ta parole est une lampe à mes pieds et une lumière sur mon sentier, éclairant chaque pas pour que je marche avec assurance et sans trébucher.",
        source: "Psaume 119:105",
        image: "Jour9.png"
    },
    {
        type: "Parole",
        text: "L'amour est patient, il est plein de bonté ; il n'est pas envieux ; il ne se vante pas, il ne s'enfle pas d'orgueil, couvrant tout et pardonnant tout.",
        source: "1 Corinthiens 13:4-7",
        image: "Jour10.png"
    }
];

// État actuel
let currentCitationIndex = 0;
const totalCitations = citationsData.length;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: false,
            mirror: true,
            offset: 100
        });
    }

    // Initialiser le menu hamburger
    initMenuToggle();

    // Initialiser les citations
    initCitations();

    // Initialiser le formulaire de contact
    initContactForm();

    // Initialiser les particules
    // La fonction createParticles doit s'assurer que l'élément avec l'ID 'particles' existe
    // Si vous utilisez la classe '.particles-bg' de votre CSS, vous devez créer l'élément ici ou dans le HTML
    // J'ai commenté l'appel à createParticles car le CSS utilise .particles-bg (déjà une solution)
    // createParticles(); 

    // Initialiser smooth scroll
    initSmoothScroll();

    // Pré-charger les images de citations pour une meilleure expérience
    preloadCitationImages();
});

// ==================== MENU HAMBURGER ====================
function initMenuToggle() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!menuToggle || !navMenu) return;

    // Toggle menu on button click
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        // Vérifie si le clic n'est pas sur le header, le menuToggle, ou le navMenu
        if (!e.target.closest('.header') && navMenu.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ==================== GESTION DES CITATIONS ====================
function initCitations() {
    const prevBtn = document.getElementById('prev-citation-btn');
    const nextBtn = document.getElementById('next-citation-btn');
    const totalSpan = document.getElementById('total-citations');

    // Afficher le nombre total
    if (totalSpan) {
        totalSpan.textContent = totalCitations;
    }

    // Afficher la première citation
    displayCitation(currentCitationIndex, 'initial');

    // Événements pour les contrôles
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentCitationIndex = (currentCitationIndex + 1) % totalCitations;
            displayCitation(currentCitationIndex, 'next');
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentCitationIndex = (currentCitationIndex - 1 + totalCitations) % totalCitations;
            displayCitation(currentCitationIndex, 'prev');
        });
    }
}

/**
 * Affiche la citation à l'index donné avec une transition animée.
 * @param {number} index - Index de la citation dans citationsData.
 */
function displayCitation(index) {
    const container = document.getElementById('citation-container');
    const currentSpan = document.getElementById('current-citation');
    
    if (!container) return;

    const data = citationsData[index];
    const oldCard = container.querySelector('.citation-card');

    // 1. PHASE DE SORTIE (Out) : Désactiver l'ancienne carte pour l'animation de sortie
    if (oldCard) {
        // Supprimer immédiatement la classe active pour déclencher l'animation de sortie
        oldCard.classList.remove('active');
        
        // Ajouter une classe d'animation de sortie si nécessaire (non fait ici, on utilise l'animation par défaut)
        // Mais nous attendons la fin de la transition CSS (0.8s) avant de retirer l'élément.
    }
    
    // Délai pour laisser l'ancienne carte faire son animation de sortie (basé sur transition: 0.8s dans le CSS)
    setTimeout(() => {
        // 2. PHASE DE CRÉATION ET D'INSERTION (In)
        
        // Contenu HTML de la citation
        const citationHTML = `
            <div class="citation-card" data-aos="zoom-in" data-aos-once="true">
                <img src="images/${data.image}" alt="${data.type} - Citation ${index + 1}" class="citation-image" loading="lazy">
                <div class="citation-overlay">
                    <p class="citation-type">${data.type}</p>
                    <blockquote class="citation-text">
                        "${data.text}"
                    </blockquote>
                    ${data.source ? `<p class="citation-source">${data.source}</p>` : ''}
                </div>
            </div>
        `;

        // Remplacer l'ancienne carte par la nouvelle
        container.innerHTML = citationHTML;
        const newCard = container.querySelector('.citation-card');
        
        // Mettre à jour le compteur
        if (currentSpan) {
            currentSpan.textContent = index + 1;
        }

        // 3. PHASE D'AFFICHAGE : Ajouter la classe 'active' pour déclencher l'animation d'entrée
        // Un petit délai (0ms) ou requestAnimationFrame est souvent nécessaire pour que le navigateur
        // enregistre le nouvel élément AVANT d'appliquer la classe 'active'.
        requestAnimationFrame(() => {
             // Appliquer la classe active pour déclencher l'opacité et la transformation
            if (newCard) {
                newCard.classList.add('active'); 
            }
        });


    }, oldCard ? 500 : 0); // Attendre 500ms si une ancienne carte existe, sinon immédiatement
}


function preloadCitationImages() {
    citationsData.forEach(citation => {
        const img = new Image();
        // S'assurer que le chemin est correct pour le pré-chargement
        img.src = `images/${citation.image}`; 
    });
}

// ==================== FORMULAIRE DE CONTACT ====================
function initContactForm() {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (!form || !formStatus) return; // S'assurer que les éléments existent

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const button = form.querySelector('button[type="submit"]');
        const originalButtonText = button.innerHTML;
        
        button.disabled = true;
        button.innerHTML = 'Envoi en cours... <i class="fas fa-spinner fa-spin"></i>';

        // Masquer le statut précédent avant le nouvel envoi
        formStatus.classList.add('hidden');
        formStatus.classList.remove('error', 'success');

        try {
            // NOTE: Remplacez l'URL `form.action` par votre endpoint de soumission réel (ex: Formspree, Netlify Forms, etc.)
            const response = await fetch(form.action, {
                method: form.method,
                body: new FormData(form),
                headers: {
                    // Supprimer l'entête 'Accept' si vous utilisez un service qui ne renvoie pas de JSON standard
                    'Accept': 'application/json' 
                }
            });

            formStatus.classList.remove('hidden');
            
            if (response.ok) {
                formStatus.textContent = 'Merci ! Votre message a été envoyé avec succès.';
                formStatus.classList.add('success');
                form.reset();
            } else {
                // Tenter de lire les erreurs JSON si la réponse n'est pas OK
                let errorMessage = 'Oups! Une erreur est survenue lors de l\'envoi de votre message.';
                try {
                    const data = await response.json();
                    if (data.errors) {
                        errorMessage = data.errors.map(error => error.message).join(', ');
                    } else if (data.error) {
                         errorMessage = data.error;
                    }
                } catch (jsonError) {
                    // Ignorer si la réponse n'est pas JSON
                }

                formStatus.textContent = errorMessage;
                formStatus.classList.add('error');
            }
        } catch (error) {
            formStatus.textContent = 'Oups! Une erreur de connexion est survenue.';
            formStatus.classList.remove('hidden', 'success');
            formStatus.classList.add('error');
        } finally {
            button.disabled = false;
            button.innerHTML = originalButtonText;
            // Scroll vers le message de statut
            formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}

// ==================== PARTICULES (Exemple de base) ====================
// La fonction est correcte pour l'exemple de base. Assurez-vous d'avoir l'élément <div id="particles">...</div> dans votre HTML.
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const numParticles = 30; // Nombre de particules
    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('span');
        particle.classList.add('particle');
        
        // Position et taille aléatoires
        particle.style.width = particle.style.height = `${Math.random() * 5 + 2}px`; // 2px à 7px
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Délai et durée d'animation aléatoires
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.animationDuration = `${Math.random() * 20 + 10}s`; // 10s à 30s
        
        container.appendChild(particle);
    }
}


// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return; 

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                // Obtenir la hauteur du header de manière sécurisée
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 0; 
                
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight, 
                    behavior: 'smooth'
                });
            }
        });
    });
}