/**
 *
 **countUniqueValues
 **Implement a function called countUniqueValues,
 **which accepts a sorted array, and counts the
 **unique values in the array. There can be negative
 **numbers in the array, but it will always be sorted.
 countUniqueValues([1,1,1,1,1,2]) // 2
 countUniqueValues([1,2,3,4,4,4,7,7,12,12,13]) // 7
 countUniqueValues([]) // 0
 countUniqueValues([-2,-1,-1,0,1]) // 4

 */
function countUniqueValues(arr) {
  let point1 = 0;
  let point2 = 1;
  for (let i = point2; i < arr.length; i++) {
    if (arr[point1] != arr[i]) {
      console.log("hello");
      point1++;
      arr[point1] = arr[i];
    }
  }
  return point1 + 1;
}

console.log(countUniqueValues([1, 1, 1, 1, 1, 2]));
