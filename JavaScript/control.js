let a = 6;

//if
if(a%2 == 0){
    console.log('a is even')
}

//if else
    if(a < 0){
       console,log('a is negative') //statement
    }else{
        console.log('a is positive')
    }

//if else if
if (a < 0){
        console.log('a is negative') 
}else if(a == 0){
    console.log('a is zero')
}else{
    console.log('a is positive')
}

//switch
let color = 'red'
switch(color){
    case 'blue':
        console.log('It is blue')
        break
    case 'red':
        console.log('It is red')
        break
    case 'pink':
        console.log('It is pink')
        break
    default:
        console.log('It is a color')
}
//while
let x = 0;
while(x < 10){
    console.log('x is ', x)
    x +=2
}
//do while
let y = 1;
do{
    console.log('y is',y)//statement
    y+=3//increment

}while(y < 10)

//for
//for(initial;CSSConditionRule;statement){}
for(let z = 0; z <= 5; z++){
    if(z == 2){
        //break;
        continue;
    }else{
 console.log('z is',z)
    }
   
}

//ternery operator
//condition ? IfTrue : IfFalse;
let e = 0;
e < 0 ? console.log('e is negative') : e == 0 ? console.log('e is zero') : console.log('e is negative')
     