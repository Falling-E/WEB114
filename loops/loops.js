/*-- Luke Myzer 11/02/26--*/
"use strict";


let cratecountfragile = 0;
let cratecountnormal = 0;
let cratecountunknown = 0;

for (let i = 1; i < 21; i++) {

    const cratefragile = i % 5 === 0;
    const cratenormal = i % 2 === 0 && i % 5 !== 0;
    const crateunknown = i % 2 !== 0 && i % 5 !== 0;

    if (cratefragile) {
        console.log("Crate #" + i + " Handle with care");
        console.log(cratecountfragile ++);
    }
    if (cratenormal) {
        console.log("Crate #" + i + " Load crate");
        console.log(cratecountnormal ++);
    }
    if (crateunknown) {
        console.log("Crate #" + i + " Inspect crate");
        console.log(cratecountunknown ++);
    }
}
console.log("Fragile crates: " + cratecountfragile);
console.log("Normal crates: " + cratecountnormal);
console.log("Inspected crates: " + cratecountunknown);

console.log("Total crates scanned: " + (cratecountfragile + cratecountnormal + cratecountunknown));



/*
my first attempt worked but i couldnt count right for the total
for (i=1; i<21; i++) {
    const cratefragile =  i % 5 !== 0;
    if (cratefragile) {
        console.log("Crate #" + i + " is fragile");
    }
}

for (i=1; i<21; i++) {
    const cratenormal = i % 2 === 0 && i % 5 !== 0;
    if (cratenormal) {
        console.log("Crate #" + i + " is normal");
    }
}

for (i=1; i<21; i++) {
    const crateunknown = i % 2 !== 0 && i % 5 !== 0;
    if (crateunknown) {
        console.log("Crate #" + i + " is unknown");
    }
}
*/