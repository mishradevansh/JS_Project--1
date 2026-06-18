
// -----------------METHOD 1------------------
{const clock = document.getElementById('clock');
setInterval(function(){
    clock.innerHTML = new Date().toLocaleTimeString();
}, 1000);}


// // --------------METHOD 2-----------------------
// {const clock = document.getElementById('clock');
// setInterval(function(){
//     let date = new Date();
//     clock.innerHTML = date.toLocaleTimeString();
// }, 1000);}
