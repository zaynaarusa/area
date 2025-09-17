
function perimeterSquare(side) {
    return 4 * side;
}

function perimeterRectangle(length, width) {
    return 2 * (length + width);
}


function perimeterTriangle(a, b, c) {
    return a + b + c;
}


function perimeterCircle(radius) {
    return 2 * Math.PI * radius;
}


console.log(" Welcome to the Perimeter Calculator! ");

let shape = prompt("Choose a shape (square, rectangle, triangle, circle):").toLowerCase();

if (shape === "square") {
    let side = parseFloat(prompt("Enter the side length:"));
    console.log(`The perimeter of the square is: ${perimeterSquare(side)}`);
}
else if (shape === "rectangle") {
    let length = parseFloat(prompt("Enter the length:"));
    let width = parseFloat(prompt("Enter the width:"));
    console.log(`The perimeter of the rectangle is: ${perimeterRectangle(length, width)}`);
}
else if (shape === "triangle") {
    let a = parseFloat(prompt("Enter side a:"));
    let b = parseFloat(prompt("Enter side b:"));
    let c = parseFloat(prompt("Enter side c:"));
    console.log(`The perimeter of the triangle is: ${perimeterTriangle(a, b, c)}`);
}
else if (shape === "circle") {
    let radius = parseFloat(prompt("Enter the radius:"));
    console.log(`The perimeter (circumference) of the circle is: ${perimeterCircle(radius).toFixed(2)}`);
}
else {
    console.log("Invalid shape selected!");
}
