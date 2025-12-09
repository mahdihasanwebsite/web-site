// start //

// ata okkhor diye kora hoyece //

// let number = document.getElementById('number')
// let  show = document.getElementById('show')
// let rendom = Math.floor(Math.random() * 30) + 1
// let result = document.getElementById('result')
// let attent = document.getElementById('attept')
// let ok = 0

// show.onclick = () => {
  
//     console.log(rendom);
//     ok++
//     attent.textContent = ok
    
//     if(number.value == rendom){
//         result.textContent = 'okk'
//         number.value = ''
//     }

//     else if(number.value > rendom){
//         result.textContent = 'ata boro hoyece Choto Koro'
//            number.value = ''
//     }
//     else if(number.value < rendom){
//         result.textContent = 'ata chot hoyece boro Koro'
//            number.value = ''
//     }

//     else {
//          result.textContent = 'kichuy Dekhate Parlam Na'
//            number.value = ''
//     }


//     }







//  Ata Num Diye Random Kora Hoyece //

let number = document.getElementById('number')
let  show = document.getElementById('show')
let num = ['hasan' , 'babul' , 'kalam' , 'bosir' , 'mehedi' , 'sobuj']
let result = document.getElementById('result')
let attent = document.getElementById('attept')
let ok = 0

show.onclick = () => {
  let rendom = num[ Math.floor(Math.random() * num.length) ]
    console.log(rendom);
    ok++
    attent.textContent = ok
    
    if(number.value == rendom){
        result.textContent = 'Congratulations'
        number.value = ''
    }

    // else if(number.value > rendom){
    //     result.textContent = 'ata boro hoyece Choto Koro'
    //        number.value = ''
    // }
    // else if(number.value < rendom){
    //     result.textContent = 'ata chot hoyece boro Koro'
    //        number.value = ''
    // }

    else {
         result.textContent = 'You Are Fail'
           number.value = ''
    }


    }

































let box = document.getElementById('box')
let click = document.getElementById('click')
let sujug = document.getElementById('sujug')
let pera = document.getElementById('pera')
let antaje = 'rlthawe;rtoihasweD;RLKGJHS;ERTGGHSER;KGKJH!@#%$%^&*()_+'
let uthe = 1
let hayre = 0

click.onclick = () => {
  uthe = ''
  hayre++
  sujug.textContent = hayre

    uthe = ''
    for(b = 1; b<=box.value; b++ ){
        let allnumber =  Math.floor(Math.random() *antaje.length) + 1
      uthe += antaje[allnumber]
        
        
    }

    pera.textContent = uthe
    box.value = ''
}






















