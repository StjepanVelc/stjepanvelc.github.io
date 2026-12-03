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
        'hero.lead': 'Razvijam poslovne aplikacije, API-je i sustave za obradu podataka. Među mojim su projektima aplikacija za vođenje servisne radionice, sustav za pretragu tvrtki i interaktivni alat za učenje matematike.',
        'hero.cta': 'Pogledaj projekte',
        'featured.label': 'Izdvojeni projekt',
        'featured.title': 'Pretraga i preporuka lokalnih tvrtki',
        'featured.desc': 'Sustav omogućuje pretragu lokalnih tvrtki i daje preporuke prema udaljenosti, kategoriji i ocjeni. Baza sadrži oko 10,2 milijuna zapisa — podatke o tvrtkama, korisnicima i recenzijama.',
        'featured.link': 'Izvorni kod na GitHubu ↗',
        'projects.title': 'Odabrani projekti',
        'projects.mathengine.desc': 'Interaktivni alat za učenje matematike prikazuje korake rješavanja zadatka i grafički prikazuje rezultat. Matematička jezgra napisana je u C++-u i izvršava se izravno u pregledniku putem WebAssemblyja.',
        'projects.mathengine.demo': 'Isprobaj uživo ↗',
        'projects.mathengine.alt': 'MathEngine: linearna jednadžba 3(x - 1) = x + 5 riješena korak po korak, rješenje x = 4',
        'projects.servicetrack.desc': 'Aplikacija za Windows koja servisnoj radionici omogućuje praćenje popravka od zaprimanja uređaja do izvoza računa. Uz svaki radni nalog vodi evidenciju klijenta, obavljenih radova i utrošenih dijelova.',
        'projects.onlineShop.desc': 'API za internetsku trgovinu s autentifikacijom korisnika i administratorskim sučeljem. Narudžbe se obrađuju transakcijski kako bi povezane promjene u bazi ostale usklađene.',
        'projects.smartshop.desc': 'Aplikacija za upravljanje zalihama i narudžbama. Provjerava unesene podatke i povezane izmjene sprema u jednoj transakciji.',
        'ml.title': 'Strojno učenje',
        'ml.classifier.desc': 'Aplikacija prepoznaje vrstu elektroničke komponente na učitanoj fotografiji. Za klasifikaciju slika korištene su konvolucijske neuronske mreže ResNet18 i EfficientNet-B0.',
        'ml.carPrice.desc': 'Model procjenjuje cijenu rabljenog automobila na temelju njegovih obilježja. Projekt obuhvaća pripremu podataka, usporedbu regresijskih modela i odabir modela slučajne šume (Random Forest).',
        'about.title': 'O meni',
        'about.p1': 'Studiram softversko inženjerstvo u Mostaru, a prethodno sam se školovao za elektromehaničara i elektrotehničara. To se iskustvo vidi i u izboru mojih projekata, od aplikacije za servisne radionice do prepoznavanja elektroničkih komponenti na fotografijama.',
        'about.more': 'Više o meni →',

        // O meni (životopis)
        'cv.title': 'O meni',
        'cv.role': 'Softverski developer i student softverskog inženjerstva u Mostaru',
        'cv.profile.title': 'Profil',
        'cv.profile.p1': 'Razvijam aplikacije za rad s podacima, od poslovnih alata za Windows do distribuiranih servisa. Projektiram modele podataka i API-je te implementiram pravila prema kojima aplikacija radi.',
        'cv.profile.p2': 'U <a href="https://github.com/StjepanVelc/yelp-system" target="_blank" rel="noopener noreferrer">sustavu za pretragu lokalnih tvrtki</a> povezao sam servise koji obrađuju upite nad podacima iz više povezanih tablica. U projektu <a href="https://github.com/StjepanVelc/MathEngine" target="_blank" rel="noopener noreferrer">MathEngine</a> razvio sam matematičku jezgru u C++-u koja se izvršava u pregledniku i prikazuje postupak rješavanja zadatka. Oba projekta imaju javno dostupan izvorni kod.',
        'cv.badge.current': 'U tijeku',
        'cv.edu.title': 'Obrazovanje i usavršavanje',
        'cv.edu.fit.title': 'Fakultet informacijskih tehnologija – FIT UNMO, Mostar',
        'cv.edu.fit.degree': 'Softversko inženjerstvo — prva godina studija',
        'cv.edu.fit.period': '2026. – 2030. (očekivani završetak)',
        'cv.edu.itba.title': 'IT Business Academy',
        'cv.edu.itba.degree': 'Program IT Management, generacija 2026.',
        'cv.edu.ita.title': 'ITAcademy – School of Programming, Sarajevo',
        'cv.edu.ita.degree': 'Jednogodišnji program AI & Python Development. Stečena kvalifikacija: Certified Python Data Analyst.',
        'cv.edu.ita.period': '2025. – 2026.',
        'cv.edu.libar.title': 'LIBAR Obrazovanje odraslih',
        'cv.edu.libar.degree': 'Elektrotehničar — dopunsko srednjoškolsko obrazovanje, završena četvrta godina i matura',
        'cv.edu.libar.period': '2024. – 2026.',
        'cv.edu.horvat.title': 'Srednja strukovna škola Antuna Horvata, Đakovo',
        'cv.edu.horvat.degree': 'Elektromehaničar',
        'cv.edu.horvat.period': '2006. – 2009.',
        'cv.skills.title': 'Znanja i vještine',
        'cv.skills.lang': 'Jezici',
        'cv.skills.dev': 'Razvoj aplikacija i komunikacija',
        'cv.skills.data': 'Baze podataka i obrada',
        'cv.skills.infra': 'Infrastruktura i nadzor',
        'cv.skills.micro': 'Mikroservisna arhitektura',
        'cv.skills.algo': 'Algoritmi i strukture podataka',
        'cv.work.title': 'Način rada',
        'cv.work.text': 'Tehničke odluke objašnjavam kroz problem koji rješavaju. U dokumentaciji opisujem kako su dijelovi sustava povezani, kako pokrenuti projekt i kako provjeriti njegovo ponašanje.',
        'cv.cta.projects': 'Pogledaj projekte',
        'cv.cta.contact': 'Kontaktiraj me →',

        // Kontakt
        'contact.title': 'Kontakt',
        'contact.subtitle': 'Otvoren sam za suradnju, projekte i prilike za posao.',
        'contact.prompt': 'Za upite o projektima, suradnji ili zaposlenju možete mi se javiti putem obrasca ili izravno e-poštom.',
        'contact.name': 'Vaše ime',
        'contact.email': 'Vaš email',
        'contact.message': 'Vaša poruka',
        'contact.send': 'Pošalji poruku',
        'contact.direct': 'E-pošta:'
    },
    en: {
        'nav.projects': 'Projects',
        'nav.about': 'About',
        'nav.contact': 'Contact',

        // Home
        'hero.title': 'Software Developer',
        'hero.lead': 'I build business applications, APIs, and data processing systems. My projects include a service workshop management app, a business search system, and an interactive math learning tool.',
        'hero.cta': 'View projects',
        'featured.label': 'Featured project',
        'featured.title': 'Local business search & recommendations',
        'featured.desc': 'The system lets users search local businesses and get recommendations by distance, category, and rating. The database holds around 10.2 million records — businesses, users, and reviews.',
        'featured.link': 'Source code on GitHub ↗',
        'projects.title': 'Selected Projects',
        'projects.mathengine.desc': 'An interactive mathematics learning tool that shows the steps of solving a problem and displays the result graphically. The math core is written in C++ and runs directly in the browser via WebAssembly.',
        'projects.mathengine.demo': 'Try it live ↗',
        'projects.mathengine.alt': 'MathEngine: linear equation 3(x - 1) = x + 5 solved step by step, solution x = 4',
        'projects.servicetrack.desc': 'A Windows application that lets a service workshop track repairs from device intake to invoice export. Each work order keeps a record of the client, work performed, and parts used.',
        'projects.onlineShop.desc': 'An API for an online store with user authentication and an admin interface. Orders are processed transactionally to keep related database changes consistent.',
        'projects.smartshop.desc': 'An inventory and order management application. It validates input data and saves related changes in a single transaction.',
        'ml.title': 'Machine Learning',
        'ml.classifier.desc': 'An application that recognizes the type of electronic component in an uploaded photo. Image classification uses the ResNet18 and EfficientNet-B0 convolutional neural networks.',
        'ml.carPrice.desc': 'A model that estimates the price of a used car based on its attributes. The project covers data preparation, comparison of regression models, and selection of a Random Forest model.',
        'about.title': 'About Me',
        'about.p1': 'I am studying software engineering in Mostar, and previously trained as an electromechanical and electrical engineering technician. That experience shows in my choice of projects, from a service workshop application to recognizing electronic components in photos.',
        'about.more': 'More about me →',

        // About (CV)
        'cv.title': 'About Me',
        'cv.role': 'Software developer and software engineering student in Mostar',
        'cv.profile.title': 'Profile',
        'cv.profile.p1': 'I build applications for working with data, from Windows business tools to distributed services. I design data models and APIs and implement the rules an application follows.',
        'cv.profile.p2': 'In the <a href="https://github.com/StjepanVelc/yelp-system" target="_blank" rel="noopener noreferrer">local business search system</a> I connected services that handle queries over data from several related tables. In <a href="https://github.com/StjepanVelc/MathEngine" target="_blank" rel="noopener noreferrer">MathEngine</a> I built a math core in C++ that runs in the browser and shows the steps of solving a problem. Both projects have publicly available source code.',
        'cv.badge.current': 'In progress',
        'cv.edu.title': 'Education and Training',
        'cv.edu.fit.title': 'Faculty of Information Technologies – FIT UNMO, Mostar',
        'cv.edu.fit.degree': 'Software Engineering — first year of studies',
        'cv.edu.fit.period': '2026 – 2030 (expected graduation)',
        'cv.edu.itba.title': 'IT Business Academy',
        'cv.edu.itba.degree': 'IT Management program, class of 2026.',
        'cv.edu.ita.title': 'ITAcademy – School of Programming, Sarajevo',
        'cv.edu.ita.degree': 'One-year AI & Python Development program. Qualification obtained: Certified Python Data Analyst.',
        'cv.edu.ita.period': '2025 – 2026',
        'cv.edu.libar.title': 'LIBAR Adult Education Institution',
        'cv.edu.libar.degree': 'Electrical Engineering Technician — supplementary secondary education; completed the fourth year and final examination',
        'cv.edu.libar.period': '2024 – 2026',
        'cv.edu.horvat.title': 'Antun Horvat Vocational School, Đakovo',
        'cv.edu.horvat.degree': 'Electromechanical Technician',
        'cv.edu.horvat.period': '2006 – 2009',
        'cv.skills.title': 'Skills',
        'cv.skills.lang': 'Languages',
        'cv.skills.dev': 'Application Development & Communication',
        'cv.skills.data': 'Databases & Data Processing',
        'cv.skills.infra': 'Infrastructure & Observability',
        'cv.skills.micro': 'Microservices Architecture',
        'cv.skills.algo': 'Algorithms and Data Structures',
        'cv.work.title': 'How I Work',
        'cv.work.text': 'I explain technical decisions through the problem they solve. In documentation I describe how the parts of a system connect, how to run the project, and how to verify its behavior.',
        'cv.cta.projects': 'View projects',
        'cv.cta.contact': 'Contact me →',

        // Contact
        'contact.title': 'Contact',
        'contact.subtitle': 'Open to collaboration, projects, and job opportunities.',
        'contact.prompt': 'For inquiries about projects, collaboration, or employment, you can reach me via the form or directly by email.',
        'contact.name': 'Your name',
        'contact.email': 'Your email',
        'contact.message': 'Your message',
        'contact.send': 'Send message',
        'contact.direct': 'Email:'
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

    // Prijevodi koji sadrže HTML (npr. poveznice unutar rečenice).
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.dataset.i18nHtml;
        if (i18n[key]) {
            el.innerHTML = i18n[key];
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

// Kontakt forma (postoji samo na kontakt.html) — šalje preko Web3Forms na e-poštu.
const WEB3FORMS_ACCESS_KEY = 'a444a6f5-9d89-4124-9299-730113a8cc21';

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const payload = {
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: 'Nova poruka s portfolija (stjepanvelc.github.io)',
            from_name: 'Portfolio kontakt forma',
            name: this.name.value,
            email: this.email.value,
            message: this.message.value,
            botcheck: this.botcheck.checked
        };

        const messageDiv = document.getElementById('formMessage');
        const submitButton = this.querySelector('button');

        submitButton.disabled = true;
        submitButton.textContent = currentLang === 'en' ? 'Sending...' : 'Šaljem...';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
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
        submitButton.textContent = currentLang === 'en' ? 'Send message' : 'Pošalji poruku';
    });
}
