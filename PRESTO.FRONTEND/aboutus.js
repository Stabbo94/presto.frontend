let opener = document.querySelector('.opener');
let circle = document.querySelector('.circle');

let teachers = [
    {name: 'Lewis', description: 'Pilota esperto britannico', url:'./media/hamilton.jpg'},
    {name: 'Fernando', description: 'Pilota esperto spagnolo', url:'./media/alonso.jpg'},
    {name: 'Sebastian', description: 'Pilota esperto tedesco', url:'./media/vettel.webp'},
    {name: 'Kimi', description: 'Pilota esperto ex campione del mondo Ferrari', url:'./media/raikkonen.jpg'}
];

teachers.forEach((docente) =>{
    let div = document.createElement('div');
    div.classList.add('moved');
    div.style.backgroundImage = `url(${docente.url})`;
    circle.appendChild(div);
});

let movedDivs = document.querySelectorAll('.moved');

let check = false;

opener.addEventListener('click', () =>{
    if(check==false){
        opener.style.transform = `rotate(45deg)`;
        movedDivs.forEach((moved, i) =>{
            let angle = 360*i/movedDivs.length;
            moved.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`;
        });
        check = true;
    }else{
        check = false;
        opener.style.transform = `rotate(0deg)`;
        movedDivs.forEach((moved, i) =>{
            moved.style.transform = `rotate(0deg) translate(0px)`;
        });
    }
    
});

let flipcard = document.querySelector('.flip-card');
let nomedocente = document.querySelector('.nomedocente');

movedDivs.forEach((moved, i)=>{
    moved.addEventListener('click', ()=>{
        flipcard.classList.remove('d-none');        
        let docente = teachers[i];
        flipcard.style.backgroundImage = `url(${docente.url})`
        
        
        
    } );
});