
let price = [250, 300, 900, 500, 340];
let ofr;

for(let amount of price){
    ofr = amount / 10;
    // amount -= ofr;
    console.log(`Main price: ${amount}\nAfter applied offer: `, amount-ofr);
    
}

console.log(price);
