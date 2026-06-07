/* ==========================
      NAVBAR SCROLL
========================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "rgba(255,255,255,.98)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

    }

    else{

        header.style.background = "rgba(255,255,255,.95)";
        header.style.boxShadow = "none";

    }

});

/* ==========================
      SCROLL REVEAL
========================== */

const reveals = document.querySelectorAll(
`
.hero,
.sobre,
.area-card,
.numero,
.diferencial,
.depoimento,
.timeline-item,
.galeria-grid img
`
);

function reveal(){

    reveals.forEach(el => {

        const windowHeight = window.innerHeight;

        const top = el.getBoundingClientRect().top;

        if(top < windowHeight - 100){

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

/* ==========================
      CONTADORES
========================== */

const counters = document.querySelectorAll(".numero h2");

const startCounter = (counter) => {

    const target = Number(
        counter.innerText.replace(/\D/g, "")
    );

    let current = 0;

    const increment = target / 80;

    const update = () => {

        current += increment;

        if(current < target){

            counter.innerText =
            Math.floor(current) + "+";

            requestAnimationFrame(update);

        }

        else{

            counter.innerText =
            target + "+";

        }

    };

    update();

};

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const h2 =
            entry.target.querySelector("h2");

            if(h2){

                startCounter(h2);

            }

            observer.unobserve(entry.target);

        }

    });

});

document.querySelectorAll(".numero")
.forEach(item => {

    observer.observe(item);

});

/* ==========================
      FAQ
========================== */

const faqQuestions =
document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer =
        question.nextElementSibling;

        if(answer.style.display === "block"){

            answer.style.display = "none";

        }

        else{

            answer.style.display = "block";

        }

    });

});

/* ==========================
      BOTÃO TOPO
========================== */

const topBtn = document.createElement("button");

topBtn.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        topBtn.classList.add("show");

    }

    else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

/* ==========================
      DARK MODE
========================== */

const darkBtn = document.createElement("button");

darkBtn.innerHTML =
'<i class="fa-solid fa-moon"></i>';

darkBtn.classList.add("dark-btn");

document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

/* ==========================
      PARALLAX HERO
========================== */

window.addEventListener("mousemove", e => {

    const circle =
    document.querySelector(".circle");

    if(!circle) return;

    let x =
    (window.innerWidth / 2 - e.pageX) / 40;

    let y =
    (window.innerHeight / 2 - e.pageY) / 40;

    circle.style.transform =
    `translate(${x}px, ${y}px)`;

});

/* ==========================
      EFEITO NOS CARDS
========================== */

const cards =
document.querySelectorAll(
".area-card, .diferencial"
);

cards.forEach(card => {

    card.addEventListener(
    "mousemove",
    (e)=>{

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        card.style.background =
        `
        radial-gradient(
        circle at ${x}px ${y}px,
        rgba(217,180,74,.18),
        white 60%
        )
        `;

    });

    card.addEventListener(
    "mouseleave",
    ()=>{

        card.style.background =
        "";

    });

});

/* ==========================
      FORM CONTATO
========================== */

const form =
document.querySelector("form");

if(form){

form.addEventListener("submit", e => {

    e.preventDefault();

    alert(
    "Mensagem enviada com sucesso!"
    );

    form.reset();

});

}

/* ==========================
      PRELOADER
========================== */

window.addEventListener("load", ()=>{

    const loader =
    document.createElement("div");

    loader.classList.add("loader");

    document.body.appendChild(loader);

    setTimeout(()=>{

        loader.remove();

    },1000);

});

/* ==========================
      TEXTO DIGITANDO
========================== */

const heroTitle =
document.querySelector(".hero h1");

if(heroTitle){

const originalText =
heroTitle.innerHTML;

heroTitle.innerHTML = "";

let i = 0;

function typeWriter(){

    if(i < originalText.length){

        heroTitle.innerHTML +=
        originalText.charAt(i);

        i++;

        setTimeout(typeWriter,15);

    }

}

typeWriter();

}

/* ==========================
      ANIMAÇÃO IMAGENS
========================== */

const galleryImages =
document.querySelectorAll(
".galeria-grid img"
);

galleryImages.forEach(img => {

    img.addEventListener("click", ()=>{

        img.classList.toggle("zoom");

    });

});

console.log(
"Site Perícia Judicial carregado."
);