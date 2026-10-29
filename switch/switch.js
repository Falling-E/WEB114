/*-- Luke Myzer 10/22/26--*/
"use strict";
let favMonth = prompt("What is your favorite month?").toLowerCase();
switch (favMonth) {
    case "december":
    case "january":
    case "february":
        alert("You love the winter months!");
        break;
    case "march":
    case "april":
    case "may":
        alert("Spring is nice with everything blooming.");
        break;
    case "june":
    case "july":
    case "august":
        alert("You enjoy the summer months!");
        break;
    case "september":
    case "october":
    case "november":
        alert("Fall is fun with all of the pretty colors.");
        break;
    default:
        alert("That is not a valid month.");
}
/* took some time to figure out the default there was just red at the bottom of my code */