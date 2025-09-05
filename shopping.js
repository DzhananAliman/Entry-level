function shopping(input) {
 
  let priceVideoCards = 250;
  let priceProcessorsPercent = 0.35;
  let priceRAMPercent = 0.10;
 
  let budgetPeter = Number(input[0]);
  let numberOfVideoCards = Number(input[1]);
  let numberOfProcessors = Number(input[2]);
  let numberOfRAM = Number(input[3]);
 
  let sumVideoCards = numberOfVideoCards * priceVideoCards;
 
  let priceProcessors = priceProcessorsPercent * sumVideoCards;
  let sumProcessor = numberOfProcessors * priceProcessors;
 
  let priceRAM = priceRAMPercent * sumVideoCards;
  let sumRAM = numberOfRAM * priceRAM;
 
  let subtotal = sumVideoCards + sumProcessor + sumRAM;
  let total = subtotal;
 
  if (numberOfVideoCards > numberOfProcessors) {
    let discount = subtotal * 0.15;
    total = subtotal - discount;
  }
 
  if (total <= budgetPeter) {
    let remainingBudget = budgetPeter - total;
    console.log(`You have ${remainingBudget.toFixed(2)} leva left!`);
  }
  if (total > budgetPeter) {
    let neededSum = total - budgetPeter;
    console.log(`Not enough money! You need ${neededSum.toFixed(2)} leva more!`);
  }
 
}

shopping(["900","2","1","3"]);