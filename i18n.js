// Zajednička HR/EN logika za sve stranice.

function detectInitialLanguage() {
    const saved = localStorage.getItem('siteLang');
    if (saved) {
        return saved;
    }
    const browserLang = (navigator.language || '').toLowerCase();
    return browserLang.startsWith('en') ? 'en' : 'hr';
}

let currentLang = detectInitialLanguage();

const translations = {
    hr: {
        'nav.projects': 'Projekti',
        'nav.about': 'O meni',
        'nav.contact': 'Kontakt',

        // Početna
        'hero.title': 'Softverski developer',
        'hero.lead': 'Razvijam aplikacije i sustave za obradu podataka. Moj rad obuhvaća projektiranje arhitekture, razvoj API-ja i implementaciju poslovnih pravila.',
        'hero.cta': 'Pogledaj projekte',
        'featured.label': 'Izdvojeni projekt',
        'featured.title': 'Pretraga i preporuka lokalnih tvrtki',
        'featured.desc': 'Mikroservisni sustav za pretragu i preporuke lokalnih tvrtki nad više od 10 milijuna zapisa. API Gateway, Redis cache-aside strategija, gRPC komunikacija između servisa, PostgreSQL i Docker infrastruktura.',
        'featured.link': 'Pogledaj projekt ↗',
        'projects.title': 'Odabrani projekti',
        'projects.mathengine.desc': 'Interaktivni alat za učenje matematike koji prikazuje postupak rješavanja korak po korak i grafički prikaz rezultata. Matematička jezgra napisana je u C++-u i izvodi se izravno u pregledniku putem WebAssemblyja.',
        'projects.mathengine.demo': 'Isprobaj uživo ↗',
        'projects.mathengine.alt': 'MathEngine: linearna jednadžba 3(x - 1) = x + 5 riješena korak po korak, rješenje x = 4',
        'projects.servicetrack.desc': 'Nativna Windows desktop aplikacija za servisne radionice — radni nalozi, klijenti, uređaji, evidencija rada i dijelova te izvoz računa.',
        'projects.onlineShop.desc': 'REST API za e-commerce s JWT autentifikacijom, administratorskim panelom, transakcijskom obradom narudžbi i slojevitom arhitekturom.',
        'projects.smartshop.desc': 'Desktop sustav za upravljanje zalihama i narudžbama s tro-slojnom arhitekturom, validacijom podataka i atomskim transakcijama.',
        'ml.title': 'Strojno učenje',
        'ml.classifier.desc': 'Klasifikacija slika elektroničkih komponenti konvolucijskim mrežama i transfer learningom (ResNet18, EfficientNet-B0), sa Streamlit sučeljem za interaktivnu predikciju.',
        'ml.carPrice.desc': 'Cjelovit regresijski ML proces za predviđanje cijena rabljenih automobila — od čišćenja podataka i inženjeringa značajki do usporedbe modela i finalnog Random Forest modela.',
        'about.title': 'O meni',
        'about.p1': 'Softverski developer s fokusom na backend razvoj, arhitekturu aplikacija i izgradnju skalabilnih sustava. Kroz projekte radim s REST API-jima, mikroservisnom arhitekturom, cache mehanizmima, relacijskim bazama podataka, kontejnerizacijom i principima sistemskog dizajna.',
        'about.more': 'Više o meni →',

        // O meni (životopis)
        'cv.title': 'O meni',
        'cv.role': 'Softverski developer — backend razvoj i distribuirani sustavi',
        'cv.profile.title': 'Profil',
        'cv.profile.text': 'Samostalno motiviran backend developer fokusiran na Python, FastAPI i distribuirane sustave. Radim na production-style backend projektima koji uključuju mikroservisnu arhitekturu, cache strategije, event-driven invalidaciju, observability, obradu većih količina podataka i skalabilne backend sustave. Fokusiran sam na performanse, pouzdanost, dijagnostiku sustava i čistu servisnu arhitekturu.',
        'cv.now.title': 'Čime se trenutačno bavim',
        'cv.now.badge': 'U tijeku',
        'cv.now.badge2': 'U tijeku',
        'cv.now.fit.title': 'Fakultet informacijskih tehnologija – FIT UNMO, Mostar',
        'cv.now.fit.desc': 'Softversko inženjerstvo — prva godina studija',
        'cv.now.itba.title': 'IT Business Academy',
        'cv.now.itba.desc': 'Program IT Management, generacija 2026.',
        'cv.edu.title': 'Obrazovanje',
        'cv.edu.fit.title': 'Fakultet informacijskih tehnologija – FIT UNMO, Mostar',
        'cv.edu.fit.degree': 'Softversko inženjerstvo',
        'cv.edu.fit.period': '2026. – 2030. (očekivani završetak)',
        'cv.edu.fit.period2': '2026. – 2030. (očekivani završetak)',
        'cv.edu.libar.title': 'LIBAR Obrazovanje odraslih',
        'cv.edu.libar.degree': 'Elektrotehničar — dopunsko srednjoškolsko obrazovanje, završena četvrta godina i matura',
        'cv.edu.libar.period': '2024. – 2026.',
        'cv.edu.horvat.title': 'Srednja strukovna škola Antuna Horvata, Đakovo',
        'cv.edu.horvat.degree': 'Elektromehaničar',
        'cv.edu.horvat.period': '2006. – 2009.',
        'cv.cert.title': 'Certifikati i edukacije',
        'cv.cert.ita.title': 'ITAcademy – School of Programming, Sarajevo',
        'cv.cert.ita.period': '2025. – 2026.',
        'cv.cert.ita.desc': 'Jednogodišnji program AI & Python Development. Stečena kvalifikacija: Certified Python Data Analyst.',
        'cv.skills.title': 'Znanja i vještine',
        'cv.skills.micro': 'Mikroservisna arhitektura',
        'cv.skills.algo': 'Algoritmi i strukture podataka',
        'cv.comm.title': 'Komunikacija',
        'cv.comm.text': 'Jasno prenosim tehničke ideje i rješenja kroz strukturirano objašnjavanje problema i pristupa. Fokusiram se na pojednostavljivanje kompleksnih koncepata u razumljiv oblik i aktivno sudjelujem u zajedničkom rješavanju problema i razmjeni tehničkog znanja.',
        'cv.cta.projects': 'Pogledaj projekte',
        'cv.cta.contact': 'Kontaktiraj me →',

        // Kontakt
        'contact.title': 'Kontakt',
        'contact.subtitle': 'Otvoren sam za suradnju, projekte i prilike za posao.',
        'contact.prompt': 'Pošaljite mi poruku:',
        'contact.name': 'Vaše ime',
        'contact.email': 'Vaš email',
        'contact.message': 'Vaša poruka',
        'contact.send': 'Pošalji',
        'contact.direct': 'Ili direktno:'
    },
    en: {
        'nav.projects': 'Projects',
        'nav.about': 'About',
        'nav.contact': 'Contact',

        // Home
        'hero.title': 'Software Developer',
        'hero.lead': 'I build applications and data processing systems. My work covers architecture design, API development, and business rule implementation.',
        'hero.cta': 'View projects',
        'featured.label': 'Featured project',
        'featured.title': 'Local business search & recommendations',
        'featured.desc': 'Microservices system for searching and recommending local businesses across 10M+ records. API Gateway, Redis cache-aside strategy, gRPC inter-service communication, PostgreSQL, and Docker infrastructure.',
        'featured.link': 'View project ↗',
        'projects.title': 'Selected Projects',
        'projects.mathengine.desc': 'Interactive mathematics learning tool that shows step-by-step solutions and graphical results. The math core is written in C++ and runs directly in the browser via WebAssembly.',
        'projects.mathengine.demo': 'Try it live ↗',
        'projects.mathengine.alt': 'MathEngine: linear equation 3(x - 1) = x + 5 solved step by step, solution x = 4',
        'projects.servicetrack.desc': 'Native Windows desktop application for service workshops — work orders, clients, devices, labor and parts tracking, and invoice export.',
        'projects.onlineShop.desc': 'REST API for e-commerce with JWT authentication, admin panel, transactional order processing, and layered architecture.',
        'projects.smartshop.desc': 'Desktop system for inventory and order management with a three-layer architecture, data validation, and atomic transactions.',
        'ml.title': 'Machine Learning',
        'ml.classifier.desc': 'Image classification of electronic components using convolutional networks and transfer learning (ResNet18, EfficientNet-B0), with a Streamlit interface for interactive prediction.',
        'ml.carPrice.desc': 'End-to-end regression ML workflow for predicting used car prices — from data cleaning and feature engineering to model comparison and a final Random Forest model.',
        'about.title': 'About Me',
        'about.p1': 'Software developer focused on backend development, application architecture, and building scalable systems. Through projects, I work with REST APIs, microservice architecture, caching mechanisms, relational databases, containerization, and system design principles.',
        'about.more': 'More about me →',

        // About (CV)
        'cv.title': 'About Me',
        'cv.role': 'Software developer — backend development and distributed systems',
        'cv.profile.title': 'Profile',
        'cv.profile.text': 'Self-motivated backend developer focused on Python, FastAPI, and distributed systems. I work on production-style backend projects involving microservices architecture, caching strategies, event-driven invalidation, observability, large-scale data processing, and scalable backend systems. I focus on performance, reliability, system diagnostics, and clean service architecture.',
        'cv.now.title': 'What I am currently doing',
        'cv.now.badge': 'In progress',
        'cv.now.badge2': 'In progress',
        'cv.now.fit.title': 'Faculty of Information Technologies – FIT UNMO, Mostar',
        'cv.now.fit.desc': 'Software Engineering — first year of studies',
        'cv.now.itba.title': 'IT Business Academy',
        'cv.now.itba.desc': 'IT Management program, class of 2026.',
        'cv.edu.title': 'Education',
        'cv.edu.fit.title': 'Faculty of Information Technologies – FIT UNMO, Mostar',
        'cv.edu.fit.degree': 'Software Engineering',
        'cv.edu.fit.period': '2026 – 2030 (expected graduation)',
        'cv.edu.fit.period2': '2026 – 2030 (expected graduation)',
        'cv.edu.libar.title': 'LIBAR Adult Education Institution',
        'cv.edu.libar.degree': 'Electrical Engineering Technician — supplementary secondary education; completed the fourth year and final examination',
        'cv.edu.libar.period': '2024 – 2026',
        'cv.edu.horvat.title': 'Antun Horvat Vocational School, Đakovo',
        'cv.edu.horvat.degree': 'Electromechanical Technician',
        'cv.edu.horvat.period': '2006 – 2009',
        'cv.cert.title': 'Certifications and Courses',
        'cv.cert.ita.title': 'ITAcademy – School of Programming, Sarajevo',
        'cv.cert.ita.period': '2025 – 2026',
        'cv.cert.ita.desc': 'One-year AI & Python Development program. Qualification obtained: Certified Python Data Analyst.',
        'cv.skills.title': 'Skills',
        'cv.skills.micro': 'Microservices Architecture',
        'cv.skills.algo': 'Algorithms and Data Structures',
        'cv.comm.title': 'Communication',
        'cv.comm.text': 'I clearly communicate technical ideas and solutions through structured problem explanations. I focus on simplifying complex concepts into understandable forms and actively participate in collaborative problem-solving and knowledge sharing.',
        'cv.cta.projects': 'View projects',
        'cv.cta.contact': 'Contact me →',

        // Contact
        'contact.title': 'Contact',
        'contact.subtitle': 'Open to collaboration, projects, and job opportunities.',
        'contact.prompt': 'Send me a message:',
        'contact.name': 'Your name',
        'contact.email': 'Your email',
        'contact.message': 'Your message',
        'contact.send': 'Send',
        'contact.direct': 'Or directly:'
    }
};

function setLanguage(lang) {
    const selected = translations[lang] ? lang : 'hr';
    const i18n = translations[selected];

    document.documentElement.lang = selected;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (i18n[key]) {
            // Ako element sadrži i druge elemente (npr. badge u naslovu), mijenja se samo tekstualni čvor.
            if (el.children.length > 0 && el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE) {
                el.firstChild.textContent = i18n[key] + ' ';
            } else {
                el.textContent = i18n[key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.dataset.i18nPlaceholder;
        if (i18n[key]) {
            el.placeholder = i18n[key];
        }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = el.dataset.i18nAlt;
        if (i18n[key]) {
            el.alt = i18n[key];
        }
    });

    const hr = document.getElementById('langHr');
    const en = document.getElementById('langEn');
    if (hr && en) {
        hr.classList.toggle('active', selected === 'hr');
        en.classList.toggle('active', selected === 'en');
    }

    currentLang = selected;
    localStorage.setItem('siteLang', selected);
}

setLanguage(currentLang);

const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', function () {
        setLanguage(currentLang === 'hr' ? 'en' : 'hr');
    });
}

// Kontakt forma (postoji samo na kontakt.html)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const formData = {
            name: this.name.value,
            email: this.email.value,
            message: this.message.value
        };

        const messageDiv = document.getElementById('formMessage');
        const submitButton = this.querySelector('button');

        submitButton.disabled = true;
        submitButton.textContent = currentLang === 'en' ? 'Sending...' : 'Šaljem...';

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                messageDiv.textContent = currentLang === 'en' ? '✓ Message sent' : '✓ Poruka poslana';
                messageDiv.className = 'form-message success';
                this.reset();
            } else {
                messageDiv.textContent = currentLang === 'en' ? '✗ Error' : '✗ Greška';
                messageDiv.className = 'form-message error';
            }
        } catch {
            messageDiv.textContent = currentLang === 'en' ? '✗ Sending failed' : '✗ Greška pri slanju';
            messageDiv.className = 'form-message error';
        }

        submitButton.disabled = false;
        submitButton.textContent = currentLang === 'en' ? 'Send' : 'Pošalji';
    });
}
