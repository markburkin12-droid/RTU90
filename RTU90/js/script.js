/* ===========================================
   МОДАЛЬНЫЕ ОКНА
=========================================== */

const modal = document.querySelector(".modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.querySelector(".close");

document.querySelectorAll(".openModal").forEach(button => {

    button.addEventListener("click", () => {

        modalTitle.textContent = button.dataset.title;
        modalText.textContent = button.dataset.text;

        modal.style.display = "block";

    });

});

closeModal.onclick = () => {

    modal.style.display = "none";

}

window.onclick = function(e){

    if(e.target == modal){

        modal.style.display = "none";

    }

}

/* ===========================================
   ФИЛЬТРАЦИЯ ГАЛЕРЕИ
=========================================== */

const filters = document.querySelectorAll(".filter");
const galleryItems = document.querySelectorAll(".gallery .item");

filters.forEach(filter=>{

    filter.addEventListener("click",()=>{

        filters.forEach(btn=>btn.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.dataset.filter;

        galleryItems.forEach(item=>{

            if(category==="all"){

                item.style.display="block";

            }

            else if(item.classList.contains(category)){

                item.style.display="block";

            }

            else{

                item.style.display="none";

            }

        });

    });

});

/* ===========================================
   СЛАЙДЕР ФАКТОВ
=========================================== */

const facts = [

"История университета начинается в 1936 году.",

"Сегодня РТУ МИРЭА объединяет несколько институтов и филиалов.",

"В университете работают десятки научных лабораторий.",

"Студенты ежегодно становятся победителями всероссийских олимпиад.",

"РТУ МИРЭА сотрудничает с ведущими промышленными предприятиями.",

"В университете активно развиваются искусственный интеллект и робототехника.",

"Ежегодно проводится множество научных конференций.",

"Выпускники университета работают в крупнейших российских IT-компаниях.",

"В структуре университета функционируют современные исследовательские центры.",

"2026 год является юбилейным — университету исполняется 90 лет."

];

let factIndex = 0;

const factBox = document.getElementById("fact");

document.getElementById("next").onclick = ()=>{

    factIndex++;

    if(factIndex>=facts.length){

        factIndex=0;

    }

    factBox.textContent=facts[factIndex];

}

document.getElementById("prev").onclick = ()=>{

    factIndex--;

    if(factIndex<0){

        factIndex=facts.length-1;

    }

    factBox.textContent=facts[factIndex];

}

/* ===========================================
   АНИМАЦИЯ СЧЁТЧИКОВ
=========================================== */

const counters = document.querySelectorAll(".counter");

function startCounters(){

    counters.forEach(counter=>{

        const target = Number(counter.dataset.target);

        let current = 0;

        const step = Math.ceil(target/150);

        const timer = setInterval(()=>{

            current += step;

            if(current>=target){

                current = target;

                clearInterval(timer);

            }

            counter.textContent=current.toLocaleString("ru-RU");

        },15);

    });

}

let counterStarted=false;

window.addEventListener("scroll",()=>{

    const block=document.querySelector(".statistics");

    const position=block.getBoundingClientRect().top;

    if(position<window.innerHeight && !counterStarted){

        counterStarted=true;

        startCounters();

    }

});

/* ===========================================
   ВИКТОРИНА
=========================================== */

document.getElementById("checkQuiz").onclick=function(){

    let score=0;

    const answer=document.querySelector("input[name='q1']:checked");

    if(answer){

        score+=Number(answer.value);

    }

    const result=document.getElementById("quizResult");

    if(score===1){

        result.innerHTML="✅ Верно! Университет основан в 1936 году.";

    }

    else{

        result.innerHTML="❌ Неверно. Правильный ответ: 1936 год.";

    }

}

/* ===========================================
   КНОПКА НАВЕРХ
=========================================== */

document.getElementById("top").onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

/* ===========================================
   ПОДСВЕТКА ПУНКТА МЕНЮ
=========================================== */

const allSections=document.querySelectorAll("section");

const sectionObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

});

allSections.forEach(section=>{

sectionObserver.observe(section);

});

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-120;

        const height=section.offsetHeight;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

/* ===========================================
   ПОЯВЛЕНИЕ КАРТОЧЕК ПРИ ПРОКРУТКЕ
=========================================== */

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0px)";

        }

    });

});

document.querySelectorAll(".card").forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition="0.8s";

    observer.observe(card);

});

/* ===========================================
   АВТОПРОКРУТКА ФАКТОВ
=========================================== */

setInterval(()=>{

    factIndex++;

    if(factIndex>=facts.length){

        factIndex=0;

    }

    factBox.textContent=facts[factIndex];

},7000);

/* ===========================================
   BURGER MENU
=========================================== */

const burger = document.getElementById("burger");

const menu = document.getElementById("menu");

burger.addEventListener("click",()=>{

    menu.classList.toggle("active");

});

document.querySelectorAll("#menu a").forEach(link=>{

    link.addEventListener("click",()=>{

        menu.classList.remove("active");

    });

});

/* ===========================================
   ЗАГРУЗКА СТРАНИЦЫ
=========================================== */

window.onload=function(){

    console.log("Виртуальный музей РТУ МИРЭА успешно загружен.");

}