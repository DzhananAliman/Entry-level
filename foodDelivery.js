function foodDelivery(input) {
let chickenMenus = Number(input[0]);
let fishMenus = Number(input[1]);
let vegMenus = Number(input[2]);
let totalSum = chickenMenus * 10.35 + fishMenus * 12.40 + vegMenus * 8.15 ;
let desertPrice = 0.2 * totalSum;
let totalPrice = totalSum + desertPrice + 2.50;
console.log(totalPrice);
    
}

foodDelivery(["2 ","4 ","3 "]);