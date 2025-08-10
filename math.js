// const Math = {
//   min: function min(num1, num2) {
//     return num2;
//   }
// }

// console.log(Math.min);

const min = Math.min(45, 21, 65, 99, 126, 5, -99);
console.log(min); //Math-->Returns the number of leading zero bits in the 32-bit binary representation of a number.
const max = Math.max(45, 21, 65, 99, 126, 5, -99,967);
console.log(max);

console.log(Math.sqrt(2));//sqrt-->Returns the tangent of a number.
console.log(Math.PI);  
console.log(Math.abs(10 - 5)); //abs-->Returns the arc cosine (or inverse cosine) of a number.
console.log(Math.round(2.25)); //round-->Returns the sine of a number.
console.log(Math.round(2.85));
console.log(Math.floor(2.95)); //floor-->Returns the natural logarithm (base e) of a number.
console.log(Math.floor(2.9999995));
console.log(Math.ceil(2.95)); //ceil-->Returns the cosine of a number.
console.log(Math.ceil(2.999995));

console.log(Math.random());//random-->Returns a supplied numeric expression rounded to the nearest integer.
console.log(Math.random() * 10);
const rand = Math.round(Math.random() * 10);
console.log(rand);