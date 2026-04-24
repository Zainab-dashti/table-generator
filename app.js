// let randomNum = Math.floor(Math.random()*10);
// console.log(randomNum);

// let randomN = Math.floor( Math.random()*10)+100
// console.log(randomNum);

// for(let i = 1; i<=10; i++){
//     document.writeln( ' My Name is Zainab Shahzad <br>');
// }

// for(let i = 1; i<=10; i++){
//     document.writeln( i," )",' My Name is Zainab Shahzad <br>');
// }


// for(let i = 1; i<=10; i++){
//     document.writeln( i," )",'  <br>');
// }

// for(let i = 10; i>=1; i--){
//     document.writeln( i," )",' <br>');
// }

// let name = prompt('Enter Your name');
// let rollNo = prompt('Enter Your roll no');
// let gender = prompt('Enter Your Gender: ')
// for(let i=1;i<=5;i++){
//     document.writeln( ' My Name is : ', name, "<br>" , 'My Roll No Is :',rollno , "<br>" 'My gender is :' ,gender,"<br>")
// }


// let table = document.getElementById('table').value;
// let range = document.getElementById('range').value;

// document.getElementById('generate').
// addEventListener('click' , ()=>)

// let table = prompt('Enter any number for table:');
//  for(let i = 1; i<=10; i++){
//     document.writeln(table, "X" , i,'=' , table*i , '<br>')
//  }

let btn = document.getElementById('generate');

btn.addEventListener('click' , ()=>{
    let table =  document.getElementById('table').value;
    let range = document.getElementById('range').value;

    for(let i = 1; i<=range; i++){
        document.writeln(table, "X" , i, "=" , table*i, "<br>");
    }
})







