
// ===========================================
// LOADER
// ===========================================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.display = "none";
    }, 2500);
});


// ===========================================
// PROGRESS BAR (SCROLL)
// ===========================================

window.addEventListener("scroll", () => {

    const progressBar = document.getElementById("progress-bar");

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";
});


// ===========================================
// BOTÃO VOLTAR AO TOPO
// ===========================================

const btnTopo = document.getElementById("topo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        btnTopo.style.display = "block";
    } else {
        btnTopo.style.display = "none";
    }

});

btnTopo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===========================================
// MENU MOBILE
// ===========================================

const menuBtn = document.getElementById("menu-mobile");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

});


// ===========================================
// CARROSSEL AUTOMÁTICO
// ===========================================

const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".slide");

let index = 0;

function showSlide(i) {

    if (i >= slides.length) index = 0;
    if (i < 0) index = slides.length - 1;

    track.style.transform = `translateX(-${index * 100}%)`;
}

// autoplay
setInterval(() => {

    index++;
    showSlide(index);

}, 4000);


// botões (caso queira expandir depois)
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

prev.addEventListener("click", () => {
    index--;
    showSlide(index);
});

next.addEventListener("click", () => {
    index++;
    showSlide(index);
});


// ===========================================
// CONTADOR ANIMADO (ESTATÍSTICAS)
// ===========================================

const counters = document.querySelectorAll("[data-count]");

const speed = 50;

const animateCounters = () => {

    counters.forEach(counter => {

        const update = () => {

            const target = +counter.getAttribute("data-count");
            const value = +counter.innerText;

            const increment = target / speed;

            if (value < target) {

                counter.innerText = Math.ceil(value + increment);

                setTimeout(update, 30);

            } else {
                counter.innerText = target;
            }
        };

        update();
    });
};


// ===========================================
// SCROLL REVEAL SIMPLES (SEM LIB)
// ===========================================

const revealElements = document.querySelectorAll("section");

const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const boxTop = el.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            el.classList.add("show");
        }

    });

};


// ===========================================
// FORMULÁRIO DE CONTATO
// ===========================================

const form = document.getElementById("formContato");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const mensagem = document.getElementById("mensagem").value;

    if (!nome || !email || !telefone || !mensagem) {
        alert("Preencha todos os campos!");
        return;
    }

    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");

    form.reset();

});


// ===========================================
// EVENTOS DE SCROLL
// ===========================================

window.addEventListener("scroll", () => {

    revealOnScroll();

    // ativa contador apenas quando stats aparece
    const statsSection = document.querySelector(".stats");

    if (statsSection) {

        const top = statsSection.getBoundingClientRect().top;

        if (top < window.innerHeight) {
            animateCounters();
        }
    }

});


// inicializa ao carregar
revealOnScroll();