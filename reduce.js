const numbers = [5, 7, 8, 9, 10]
const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
} );

const product = numbers.reduce ((accumulator, currentValue) => {
    return accumulator * currentValue;
});

console.log (sum)
console.log (product)