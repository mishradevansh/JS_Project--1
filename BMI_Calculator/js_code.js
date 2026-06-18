// {const form = document.querySelector('form')
// form.addEventListener('submit', function(e){
//     e.preventDefault()
//     const height = parseInt(document.querySelector('#height').value)
//     const weight = parseInt(document.querySelector('#weight').value)
//     const result = document.querySelector('#results')

//     if(height === '' || height <= 0 || isNaN(height)){
//         result.innerHTML = `Please enter a valid height ${height}`
//     } 
//     else if(weight === '' || weight <= 0 || isNaN(weight)){
//         result.innerHTML = `Please enter a valid weight ${weight}`
//     }
//     else{
//         const bmi = (weight/((height**2)/10000)).toFixed(2)
//         result.innerHTML = `<span >Your BMI : ${bmi}</span>`
//     }
// })}

const form = document.querySelector('form')
form.addEventListener('submit',function(e){
    e.preventDefault()
    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results')

    if(height === '' || height <= 0 || isNaN(height)){
        results.innerHTML = `Enter a valid height ${height}`
    }
    else if(weight === '' || weight <= 0 || isNaN(weight)){
        results.innerHTML = `Enter a valid weight ${weight}`
    }
    else{
        const bmi = (weight/((height**2)/10000)).toFixed(2)
        if(bmi < 18.6){
            results.innerHTML = `<span>Your BMI is : ${bmi} (Underweight)</span>`
        }
        if((bmi >= 18.6) & (bmi <=24.9)){
            results.innerHTML = `<span>Your BMI is : ${bmi} (Healthly)</span>`
        }
        else{
            results.innerHTML = `<span>Your BMI is : ${bmi} (Overweight)</span>`
        }
    }
})