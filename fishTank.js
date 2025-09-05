function fishTank(input) {
let lenghtInCm = Number(input[0]);
let widthInCm = Number(input[1]);
let heightInCm = Number(input[2]);
let precentage = Number(input[3]);
let volumeAquarium = lenghtInCm * widthInCm * heightInCm;
let volumeLiters = volumeAquarium * 0.001;
let needetLiters = volumeLiters * (1 - 0.17);
console.log(needetLiters);
    
}

fishTank(["85 ","75 ","47 ","17 "]);
