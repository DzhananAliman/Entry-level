function vacation(input) {
    let moneyNeededforTrip = Number(input[0]);
    let availableMoney = Number(input[1]);
    let index = 2;
    let spendorSave = input[index];
    let daysInArollSpending = 0;
    let days = 0;
    while (availableMoney < moneyNeededforTrip && daysInArollSpending !== 5) {
        spendorSave = input[index];
        const moneyspendingorsaving = Number(input[index + 1]);
        index += 2;
        if (spendorSave === "spend") {
            availableMoney -= moneyspendingorsaving;
            if (availableMoney < 0) {
                availableMoney = 0;
            }
            daysInArollSpending++;
            days++;
        }
        if (spendorSave === "save") {
            availableMoney += moneyspendingorsaving;
            daysInArollSpending = 0
            days++;
        }
    }
    if (daysInArollSpending === 5) {
        console.log(`You can't save the money.`);
        console.log(`${days}`);
    } else {
        console.log(`You saved the money for ${days} days.`);
    }
}

vacation(["2000",

"1000",

"spend",

"1200",

"save",

"2000"]);