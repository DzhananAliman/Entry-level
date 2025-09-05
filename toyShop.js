function toyShop(input) {
   let tripPice = Number(input[0]);
   let puzzleCount = Number(input[1]);
   let talkingDolls = Number(input[2]);
   let bearsCount = Number(input[3]);
   let minionCount = Number(input[4]);
   let truckCount = Number(input[5]);
   let moneyEarned = (puzzleCount * 2.60) + (talkingDolls * 3) + (bearsCount * 4.10) + (minionCount * 8.20) + (truckCount * 2);
    let toysCount = puzzleCount + talkingDolls + bearsCount + minionCount + truckCount;
 if (toysCount >= 50) {
    moneyEarned *= 0.75
 }
 moneyEarned *= 0.90;
 if (moneyEarned >= tripPice) {
    let moneyLeft = moneyEarned - tripPice;
    console.log(`Yes! ${moneyLeft.toFixed(2)} lv left.`);
 } else {
    let moneyNeeded = tripPice - moneyEarned;
    console.log(`Not enough money! ${moneyNeeded.toFixed(2)} lv needed.`);
 }
}

toyShop(["40.8","20","25","30","50","10"]);