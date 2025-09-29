/* Collegamento a File JSON */

fetch('./annunci.json',).then( (response) => response.json()).then((data) => {
    data.sort((a , b) => a.price - b.price)
    
    let radiowrapper = document.querySelector('#radiowrapper');
    let cardwrapper = document.querySelector('#cardwrapper');
    
    function radioCreate(){
        let categories = data.map( (annuncio) => annuncio.category)
        console.log(categories);
        
        let uniquecategories = Array.from(new Set(categories));
        console.log(uniquecategories);
        
        uniquecategories.forEach((category) => {
            let div = document.createElement('div');
            div.classList.add('form-check');
            div.innerHTML = `
            <div>
            <input class="form-check-input" type="radio" name="radioDefault" id="${category}">
            <label class="form-check-label" for="${category}">
            ${category}
            </label>
            </div>
            `;
            radiowrapper.appendChild(div);
            
        })
        
    }
    
    radioCreate();
    
    function showCards(array){
        cardwrapper.innerHTML = '';
        array.forEach((annuncio) => {
            let div = document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML = `
            <p class="fw-semibold mt-4" title="${annuncio.name}">${annuncio.name}</p>
            <p>${annuncio.category}</p>
            <p>€ ${annuncio.price}</p>
            `;
            cardwrapper.appendChild(div);
            
        });
    }
    
    showCards(data);
    
    let radiobuttons = document.querySelectorAll('.form-check-input');
    function filterByCategoria (array){
        
        let categoria = Array.from(radiobuttons).find((bottone) => bottone.checked).id;
        
        if(categoria != 'All'){
            let filtered = array.filter((annuncio) => annuncio.category == categoria)
            return filtered;
        }else{
            return array
        }
    };
    
    
    radiobuttons.forEach((button)=>{
        button.addEventListener('click', () => {
            globalFilter();
        });
    });
    
    let priceinput = document.querySelector('#priceinput');
    let priceValue = document.querySelector('#priceValue');
    
    function setPriceInput(){
        
        let prices = data.map((annuncio) => +annuncio.price);
        prices.sort((a, b) => a - b);
        let maxPrice = Math.ceil(prices.pop());
        priceinput.max = maxPrice;
        priceinput.value = maxPrice;
        priceValue.innerHTML = maxPrice;
        
    }
    
    setPriceInput();
    
    function filterByPrice(array){
        let filtered = array.filter((annuncio) => +annuncio.price <= priceinput.value);
        return filtered;
        
    };
    
    priceinput.addEventListener('input', () => {
        priceValue.innerHTML = priceinput.value;
        globalFilter();
    });
    
    let wordInput = document.querySelector('#wordInput');
    function filterByWord(array){
        let filtered = array.filter((annuncio) => annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase()));
        return filtered;
        
    };
    
    wordInput.addEventListener('input', () => {
        globalFilter();
    });
    
    function globalFilter(){
        let filteredByCategory = filterByCategoria(data);
        let filteredByPrice = filterByPrice(filteredByCategory);
        let filteredByWord = filterByWord(filteredByPrice);

        showCards(filteredByWord);
    };
    
});


