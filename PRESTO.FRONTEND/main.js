// Chiamata asincrona per numeri dinamici


let firstnumber = document.querySelector('#firstnumber');
let secondnumber = document.querySelector('#secondnumber');
let thirdnumber = document.querySelector('#thirdnumber');
let fourthnumber = document.querySelector('#fourthnumber');

let confirm = true;



function createInterval(n, element, time){
    
    let counter = 0;
    
    let interval = setInterval( ()=> {
        if(counter < n){
            counter++
            element.innerHTML = counter;
        } else {
            clearInterval(interval);
        } 
        
    }, time);
    
};


let observer = new IntersectionObserver( (entries)=> {
    
    entries.forEach( (entry) => {
        if(entry.isIntersecting && confirm){
            createInterval(150, firstnumber, 100)
            createInterval(350, secondnumber, 50)
            createInterval(75, thirdnumber, 130)
            createInterval(290, fourthnumber, 70)
            confirm = false;
            
        }
    });
    
});

observer.observe(firstnumber);


let reviews = [
    {user: 'Giovanni B.', description: 'Un sito eccellente e molto utile', rank: 5},
    {user: 'Alessia C.', description: 'Le offerte sono molto convenienti', rank: 4},
    {user: 'Piera S.', description: 'Potrebber migliorare la newsletter', rank: 3},
    {user: 'Emanuele T.', description: 'Una user experience strepitosa', rank: 5},
    {user: 'Antonella D.', description: 'Consigliatissimo!', rank: 5},
    {user: 'Giulia F.', description: 'Il riferimento per il mio tempo libero', rank: 5},
    {user: 'Luca B.', description: 'Ottimo sito molto rapido', rank: 5},
];


let swiperwrapper = document.querySelector('.swiper-wrapper');

reviews.forEach((recensione) => {
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
<div class="card-review">
    <p class="lead text-center mt-5 fw-bold fst-italic">${recensione.description}; ${recensione.rank} / 5</p>
    <p class="text-center fst-italic">${recensione.user}</p>
</div>
`;
    swiperwrapper.appendChild(div)
});


// Swiper

const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,
    
    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
    },
    
    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    
    // And if we need scrollbar
    scrollbar: {
        el: '.swiper-scrollbar',
    },
});

