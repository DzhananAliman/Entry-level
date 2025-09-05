function lunchBreak(input) {
    let movieName = input[0];
    let episodeLength = Number(input[1]);
    let breakTime = Number(input[2]);

    let lunchTime = breakTime * (1 / 8);
    let breathTime = breakTime * 0.25;

    let timeLeft = breakTime - (lunchTime + breathTime);

    if (timeLeft >= episodeLength) {
        console.log(`You have enough time to watch ${movieName} and left with ${Math.ceil(timeLeft - episodeLength)} minutes free time.`);
    } else if (timeLeft < episodeLength) {
        console.log(`You don't have enough time to watch ${movieName}, you need ${Math.ceil(episodeLength - timeLeft)} more minutes.`);
    }
}

lunchBreak(["Game of Thrones","60","96"]);