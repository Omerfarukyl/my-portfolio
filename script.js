// Projectgegevens - Voeg hier je eigen projecten toe
const projects = [
    {
        id: 1,
        title: "Hair BY LISS - Kappersalon Website",
        description: "Dit is een van de projecten die ik heb ontwikkeld tijdens mijn stage. Een moderne en professionele website voor kappersalon Hair BY LISS in Den Haag. Het project omvat een volledig responsive design met een elegante hero sectie, online afspraaksysteem, en uitgebreide dienstenpagina's. De website beschikt over WhatsApp en telefoon integratie, openingstijden weergave, en gedetailleerde informatie over behandelingen zoals Keratine, Olaplex en hoofdhuidbehandelingen. Tijdens mijn stage heb ik dit project volledig ontwikkeld met moderne webtechnologieën voor optimale gebruikerservaring en snelle laadtijden. Het design combineert minimalisme met functionaliteit, met een duidelijke focus op gebruiksvriendelijkheid en professionele presentatie.",
        image: "images/kapper1.png",
        images: [
            "images/kapper1.png",
            "images/kapper2.png",
            "images/kapper3.png",
            "images/kapper4.png"
        ]
    },
    {
        id: 2,
        title: "LeerApp - Leerplatform",
        description: "Dit is een schoolproject waarbij ik een interactief leerplatform heb ontwikkeld. De applicatie biedt studenten de mogelijkheid om op een gebruiksvriendelijke manier te leren en hun voortgang bij te houden. Het project werd uitgevoerd als onderdeel van mijn opleiding en toont mijn vaardigheden in frontend en backend ontwikkeling. Technologieën: HTML5, CSS3, JavaScript, React, Node.js, en MongoDB. Het project demonstreert mijn vermogen om complexe applicaties te bouwen met focus op gebruikerservaring en educatieve functionaliteit.",
        image: "images/leer1.png",
        images: [
            "images/leer1.png",
            "images/leer2.png",
            "images/leer3.png",
            "images/leer4.png"
        ]
    },
    {
        id: 3,
        title: "Rijschool Website",
        description: "Dit project heb ik ontwikkeld tijdens mijn stage vorig jaar bij een webontwikkelingsbedrijf. Het betreft een volledige website voor een rijschool met functionaliteiten zoals online lesboekingen, instructeurprofielen, en een klantportaal. Tijdens deze stage heb ik gewerkt aan zowel frontend als backend ontwikkeling, waarbij ik nauw samenwerkte met het team om de wensen van de klant te realiseren. Het project heeft mijn praktische ervaring in professionele webontwikkeling aanzienlijk vergroot. Technologieën: HTML5, CSS3, JavaScript, React, PHP, MySQL, en RESTful API's. Dit project toont mijn vermogen om in een professionele omgeving te werken en complexe webapplicaties te ontwikkelen.",
        image: "images/rijschool1.png",
        images: [
            "images/rijschool1.png",
            "images/rijschool2.png",
            "images/rijschool3.png",
            "images/rijschool4.png",
            "images/rijschool5.png"
        ]
    },
    {
        id: 4,
        title: "Scooter Verhuur Platform",
        description: "Dit is een schoolproject waarbij ik een online platform heb ontwikkeld voor scooterverhuur. De applicatie biedt gebruikers de mogelijkheid om scooters te bekijken, beschikbaarheid te controleren en online te reserveren. Het project heeft mijn vaardigheden in full-stack ontwikkeling versterkt en liet me kennismaken met complexe booking systemen en real-time beschikbaarheidscontrole. Ik heb gewerkt aan zowel de gebruikersinterface als de backend logica voor reserveringen en betalingen. Technologieën: HTML5, CSS3, JavaScript, Vue.js, Node.js, Express, MongoDB, en Stripe API voor betalingen. Dit project toont mijn vermogen om praktische, gebruiksvriendelijke applicaties te ontwikkelen die echte bedrijfsbehoeften oplossen.",
        image: "images/scooter 1.png",
        images: [
            "images/scooter 1.png",
            "images/scooter 2.png"
        ]
    },
    {
        id: 5,
        title: "Healthy Lifestyle App",
        description: "Dit is een schoolproject dat ik vorig jaar heb ontwikkeld. De applicatie helpt gebruikers bij het bijhouden van hun gezondheidsdoelen, voeding en lichaamsbeweging. Het project combineert moderne frontend technologieën met een robuuste backend voor dataopslag en gebruikersbeheer. Tijdens de ontwikkeling heb ik gewerkt met TypeScript voor type-veilige code en Tailwind CSS voor een moderne, responsive gebruikersinterface. De backend is gebouwd met Node.js en Express voor API endpoints, en PostgreSQL voor betrouwbare dataopslag. Dit project heeft mijn vaardigheden in full-stack ontwikkeling met moderne technologieën aanzienlijk versterkt. Technologieën: React, TypeScript, Tailwind CSS, Node.js & Express, PostgreSQL, JWT authenticatie, en RESTful API's.",
        image: "images/healthy1.png",
        images: [
            "images/healthy1.png",
            "images/healthy2.png",
            "images/healthy3.png",
            "images/healthy4.png"
        ]
    }
];

// Projecten weergeven
function displayProjects() {
    const grid = document.getElementById('projectsGrid');
    
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.onclick = () => openModal(project);
        
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image" onerror="this.src='https://via.placeholder.com/400x400/cccccc/666666?text=Afbeelding+Niet+Geladen'">
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Modal openen
function openModal(project) {
    const modal = document.getElementById('projectModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    
    // Als er meerdere afbeeldingen zijn, toon de eerste
    if (project.images && project.images.length > 0) {
        modalImage.src = project.images[0];
    } else {
        modalImage.src = project.image;
    }
    
    modalImage.alt = project.title;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    
    // Als er meerdere afbeeldingen zijn, voeg een galerij toe
    const modalBody = document.querySelector('.modal-body');
    const existingGallery = modalBody.querySelector('.image-gallery');
    if (existingGallery) {
        existingGallery.remove();
    }
    
    if (project.images && project.images.length > 1) {
        let galleryHTML = '<div class="image-gallery">';
        project.images.forEach((img, index) => {
            const isActive = index === 0 ? 'active' : '';
            galleryHTML += `<img src="${img}" alt="${project.title} ${index + 1}" class="gallery-thumbnail ${isActive}" data-image="${img}">`;
        });
        galleryHTML += '</div>';
        
        modalBody.insertAdjacentHTML('afterbegin', galleryHTML);
        
        // Event listeners voor thumbnails
        document.querySelectorAll('.gallery-thumbnail').forEach(thumb => {
            thumb.addEventListener('click', function() {
                changeModalImage(this.getAttribute('data-image'));
            });
        });
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Functie om modal afbeelding te wijzigen
function changeModalImage(imageSrc) {
    const modalImage = document.getElementById('modalImage');
    modalImage.src = imageSrc;
    
    // Update actieve thumbnail
    document.querySelectorAll('.gallery-thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
        if (thumb.getAttribute('data-image') === imageSrc) {
            thumb.classList.add('active');
        }
    });
}

// Modal sluiten
function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    displayProjects();
    
    // Modal sluitknop
    const closeBtn = document.querySelector('.close');
    closeBtn.onclick = closeModal;
    
    // Modal sluiten bij klik buiten modal
    window.onclick = (event) => {
        const modal = document.getElementById('projectModal');
        if (event.target === modal) {
            closeModal();
        }
    };
    
    // Modal sluiten met ESC toets
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });

    // Smooth scroll voor navigatie links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animate stats
    const animateStats = () => {
        const stats = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            entry.target.textContent = target;
                            clearInterval(timer);
                        } else {
                            entry.target.textContent = Math.floor(current);
                        }
                    }, 30);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));
    };

    // Fade in animatie voor secties
    const fadeInSections = () => {
        const sections = document.querySelectorAll('section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(section);
        });
    };

    // Initialize animations
    animateStats();
    fadeInSections();
});
