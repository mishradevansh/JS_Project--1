const buttouns = document.querySelectorAll('.button')
const body = document.querySelector('.bodyclass')

buttouns.forEach(function(buttoun){
    buttoun.addEventListener('click', function(e){
        if(e.target.id === 'grey'){
            body.style.backgroundColor = e.target.id;
        }
        if(e.target.id === 'cream'){
            body.style.backgroundColor = "rgb(255, 183, 142)";
        }
        if(e.target.id === 'blue'){
            body.style.backgroundColor = e.target.id;
        }
        if(e.target.id === 'yellow'){
            body.style.backgroundColor = e.target.id;
        }
    });
});