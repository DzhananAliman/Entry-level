function depositCalculator(input) {
   let depositedSum = Number(input[0]);
   let depositPeriod =Number(input[1]);
   let annualInterestPercent = Number(input[2]);
   let annualIntestDecimal = annualInterestPercent / 100;
   let sum = depositedSum + depositPeriod * ((depositedSum * annualIntestDecimal) / 12);
   console.log(sum);

}

depositCalculator(["200 ","3 ","5.7 "]);