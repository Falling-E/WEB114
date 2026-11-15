"use strict";


let username = "";
while (true) {
    username = prompt("Enter your username:");
    if (username === null) {
        break;
    }

    if (username === "") {
        alert("Username cannot be empty.");
    }

    if (username !== null && username !== "") {
        username = username.trim();
        console.log(username);
        break;
    }
}





function CalcGasAverage() {
    let input;
    let count = 0;
    let total = 0;
    let money = 0;
    let average = 0;

    while (true) {
        input = prompt("Enter your gas bill amount: , to quit enter '-1'");
        money = Number(parseFloat(input).toFixed(2));

        if (money === -1) {
            break;
        }
        if (money > 0) {
            total += money;
            count++;
        }
        
    }

    if (count > 0) {
        average = total / count;

        }
    return average;


}

let average = CalcGasAverage();




    if (average === 0) {
        alert("No entries");
    }
     if (average === 1) {
        alert(username + "'s gas total is: $" + average + ".");
    }
    if (average > 1) {
        alert(username + "'s average weekly gas bill is $" + average + ".");
    }
console.log(average);