
function cToF(celsius) {
    let fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}


function fToC(fahrenheit) {
    let celsius = (fahrenheit - 32) * 5/9;
    return celsius;
}



let c = prompt("enter the value of c:") ;



console.log(c + "°C = " + cToF(c) + "°F");

let f = prompt("enter the value of f:") ;

console.log(f + "°F = " + fToC(f) + "°C");