// Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.
//  function celciusCalculate(inputtemp){
//     const result = ( inputtemp - 32 ) * 0.56;
//     return result;
//  }
//  const output = celciusCalculate(20);
//  console.log(output)

// You are given an array of numbers. Count how many times the a number is repeated in the array.
// sample-input: numbers = [5,6,11,12,98, 5]

function findDuplicate(array) {
    const count = {};

    for (const num of array) {
        if (count[num]) {
            count[num]++;
        } else {
            count[num] = 1;
        }
    }

    return count;
}

// Example
const result = findDuplicate([1, 2, 2, 3, 1, 2]);
console.log(result);