let numbers=[10,20,30,40];

let sum=0;

for(let i=0; i <numbers.length;i++){
    sum +=numbers[i];
};

console.log(`Total=${sum}`);


console.log('sesstion22');


let colors=['red','green','blue','yellow'];

for(let color of colors){
    console.log(color);
};








let students=[
    {name:'Ali',ago: 14},
    {name:'Sara',ago:15},
    {name:'Omar',ago:14}

];

for(let [key,value] of Object.entries(students)){
    console.log(value);
    console.log(key,value)
}
console.log(Object.entries(students));








