//Assignment 1: Create and Modify an Object

const students = {
    name: "rahul",
    age: 26,
    grade: "B"
};


console.log((students.grade) = "A+");
console.log((delete students.subject));
console.log((students.subject) = "math");

//Assignment 2: Nested Object

const book = {
    title: "The almanack of naval ravikant",
    author: "Eric Jorgenson",
    details:{
            pages :`242 to 244 pages`,
            genre:`self-help , financial , Money pyschology`
    } 
};   


console.log(book.details.pages, book.details.genre);

//Assignment 3: Loop Through an Object

const product={
    name:"smartphone",
    price:25999,
    stock:"available"
};

for(let key in product){
    console.log(key + ":", product[key]);
}

//Assignment 4: Add Methods to an Object

const calculation={
    add: function(a,b){
        return a+b;
    },
    subtract: function(a,b){
        return a-b;
    },
    multiply: function(a,b){
        return a*b;
    },
    divide: function(a,b){
        return a/b;
    }
};

console.log(calculation.add(5,8));
console.log(calculation.subtract(5,8));
console.log(calculation.multiply(5,8));
console.log(calculation.divide(5,8));

//Assignment 5: Compare Objects

const person1={
    name:"Rahul",
    age:26,
}; 

const person2={
    name:"rohan",
    age:26,
};

if(person1.name===person2.name){
    console.log(`both person have same name`);
}else{
    console.log(`different names`);
}

if(person1.age===person2.age){
    console.log(`they have same age`);
}else{
    console.log(`they have different age`);
}

//Assignment 5: Mini Task Management 

let tasks=[];

function addTask(task){
    tasks.push(task);
    console.log("Task added =", task);
}

addTask("studied for 1 hr");
addTask("had breakfast");
