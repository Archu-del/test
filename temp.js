console.log("SRIT")

//datatypes in js
num = 12;
str = "hi";
bigint = 1234578946;

//undefined
null1=null;

//var let constant
var name="srit"
console.log(name1)
var name1="hello"
console.log(name1)


let course="csm"

let age=20
console.log(age)
age=21
console.log(age)

const givename="srinivasa rit"
console.log(givename)

function generateWelcomeMessage(name){
 return "Welcome," + name + "! good morning ";
}
let welcome_message = generateWelcomeMessage(name1);
console.log(welcome_message);

var name1 = "Archana";
roll_num = 10;
 function generateMessage(name1){
    return "Hello ! " + name1 +" , Your roll Number is :" +roll_num;
}
let test = generateMessage(name1);
console.log(test);

console.log(age+2);
console.log(age-2);

length = 6;
breadth = 4;
function rectanglearea(){
    return "Area of a rectangle " +length*breadth;
}
let sample=rectanglearea()
console.log(sample);

//another method
function arearectangle(length,breadth){
    return "Area of a rectangle " +length*breadth;
}
let sample1=arearectangle(10,5);
console.log(sample1);

length = 12;
breadth = 6;
Area_rectangle = length*breadth;
console.log(Area_rectangle);

function factorial(n) {
    return "Factorial of 5 : " +n*(n-1);
}
let simple=factorial(5);
console.log(simple);

let a,b;
function add(a,b){
    return "addition : "+ (a+b);
}
function mul(a,b){
    return "multiplication : "+ (a*b);
}
function sub(a,b){
    return "subtraction : "+ (a-b);
}
function div(a,b){
    if(b===0){
        return "error: cannot divide by zero!";
    }
    return a/b;
}
console.log(add(4,2));
console.log(mul(4,2));
console.log(sub(4,2));
console.log(div(4,2));
 
function compoundinterest(p,t,r){
    return (p,t,r)/100 ;
}
let amount=compoundinterest(2,5,6);
console.log(amount);

//if condition 
if(age>=18)
    console.log("you are eligible");
else 
    console.log("you are  not eligible");

let  score = 85;
 if (score >=90){
    console.log("A grade");
 }
 else if (score>=80){
    console.log("B grade");
 }
else if(score>=70){
    console.log("c grade");
 }
 else {
    console.log("Fail");
 }
// person travelling from a to b at a speed of 30 kmph,speed will be doubled for every 10 min 
//calculate  the distance if max speed is 120 kmph and it travels for 96 min

let speed = 30;
let distance = 0;
for(let i = 10; i < 90; i += 10) {
    distance = distance + speed / 6;
    if(speed < 120) {
        speed *= 2;
    }
}
distance = distance + speed / 10;
console.log(distance);

// 
function calculatePrice(kms) {
    let price = 0;

    if (kms <= 4) {
        price = 30;
    } else if (kms <= 9) {
        price = 30 + (kms - 4) * 10;
    } else if (kms <= 19) {
       price = 30 + (5 * 10) + (kms - 9) * 15;
    } else {
        price = 30 + (5 * 10) + (10 * 15) + (kms - 19) * 20;
    }

    console.log("Total price for", kms, "km is Rs.",price);
}

calculatePrice(19.5);


// while loop
let i =  0;
while(i<3){
    console.log(i);
    i++;
}

// print 5 table using while loop
let n=5,m=0,l;
while(m<=10){
    l=n*m;
    console.log(n+ " * "+m+ "="+l );
    m++;
}

const myDiv = document.getElementById('myDiv');
 
myDiv.textcontent ='Hello,doc manipulate!';
// add a class
myDiv.classList.add('highlight');
//create a paragraph and appened it
const newparagraph = document.createElement('p');
newparagraph.textContent='this is a new paragraph';
myDiv.appendChild(newparagraph);

//add an event listener
myDiv.addEventListener('click',()=>{
    alert('Div clicked!');
});

