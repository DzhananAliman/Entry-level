function cinemaTickets(input) {
    let student = standard = kid = 0;
 
    while (true) { 
        let movie = input.shift();
        if (movie == 'Finish') break;           
 
        let seats = input.shift();
        let tickets = 0;
 
        for (let i = 0; i < seats; i++) { 
            let chairs = input.shift() 
            if (chairs == 'End') break;   
            
            if (chairs == 'student') student++;
            if (chairs == 'standard') standard++;
            if (chairs == 'kid') kid++;
            tickets++;
        }
        console.log(`${movie} - ${(tickets / seats * 100).toFixed(2)}% full.`);
    }
    
    const totalTickets = student + standard + kid
    console.log('Total tickets:', totalTickets);
    console.log((student / totalTickets * 100).toFixed(2) + '%', 'student tickets.');
    console.log((standard / totalTickets * 100).toFixed(2) + '%', 'standard tickets.');
    console.log((kid / totalTickets * 100).toFixed(2) + '%', 'kids tickets.');
}

cinemaTickets(["The Matrix",

"20",

"student",

"standard",

"kid",

"kid",

"student",

"student",

"standard",

"student",

"End",

"The Green Mile",

"17",

"student",

"standard",

"standard",

"student",

"standard",

"student",

"End",

"Amadeus",

"3",

"standard",

"standard",

"standard",

"Finish"]);