function cinema(input) {
let filmType = input[0];
let rows = Number(input[1]);
let cols = Number(input[2]);

let totalPlaces = rows * cols;
let price = 0;

if (filmType === 'Premiere') {
    price = totalPlaces * 12;

} else if (filmType === 'Normal') {
    price = totalPlaces * 7.50;

} else if (filmType === 'Discount') {
    price = totalPlaces * 5;

}
 console.log(`${price.toFixed(2)} leva`);
}

cinema(["Premiere","10","12"]);