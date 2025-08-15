
let marks = [56, 78, 89, 45, 24, 78];
let sum = 0;

for(let val of marks){
    sum += val;
}

let avg = sum / marks.length;

console.log(`Average of marks is ${avg}`);
