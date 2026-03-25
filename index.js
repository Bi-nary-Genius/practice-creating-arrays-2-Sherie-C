// Task 1 Initialize the Array
let emptyLetters = Array(7);
let filledLetters = emptyLetters.fill("Hello");
console.log(emptyLetters);

// Task 2 Update the Array
emptyLetters.fill("Hey!", 0, 1);
emptyLetters.fill("Love!", 1,4);
console.log(emptyLetters);

// Task 3 Populate the Array with a forLoop
let sixFigs = Array(5);
for (let i= 0; i < sixFigs.length; i++){
    sixFigs [i] = i * 10;
    
}
console.log(sixFigs);