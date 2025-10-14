//2 arrays
//condition: 1st array square is next array.
//frequency should be tthe same

//[1,2] [1,4] valid
// function name =same(arr1,arr2)
/*
PROBLEM SOLVINGUnderstand the Problem
Explore Concrete Examples
Break It Down
Solve/Simplify
Look Back and Refactor

*/
/*
same([1,2],[1,4]) true
same([2,5],[4,25,4]) false frequency is more
*/

function same(arr1, arr2) {
  if (arr1.length != arr2.length) {
    return false;
  }
  let frequencyCountObject = {};
  let frequencyCountObjectSquare = {};

  for (x of arr1) {
    frequencyCountObject[x] = (frequencyCountObject[x] || 0) + 1;
  }
  for (x of arr2) {
    frequencyCountObjectSquare[x] = (frequencyCountObjectSquare[x] || 0) + 1;
  }

  for (x of arr1) {
    let squared = x ** 2;
    if (!(squared in frequencyCountObjectSquare)) return false; // key missing
    if (frequencyCountObject[x] != frequencyCountObjectSquare[x ** 2])
      return false;
  }
  return true;
}

// Tests
console.log("Tests (expected):");
console.log("same([1,2,3],[1,4,9]) ->", same([1, 2, 3], [1, 4, 9])); // true
console.log("same([1,2,2],[1,4,4]) ->", same([1, 2, 2], [1, 4, 4])); // true
console.log("same([1,2,3],[1,5,9]) ->", same([1, 2, 3], [1, 5, 9])); // false (length mismatch)
console.log("same([2,5],[4,25,4]) ->", same([2, 5], [4, 25, 4])); // false (frequency mismatch)
