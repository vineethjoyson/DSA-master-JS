/**
 * SLIDING WINDOW
 This pattern involves creating a
 window which can either be an array or
 number from one position to another
 Depending on a certain condition, the
 window either increases or closes (and a
 new window is created)
 Very useful for keeping track of a subset of
 data in an array/string etc

 **Problem:  Write a function called maxSubarraySum which accepts
                an array of integers and a number called n. The function
                should calculate the maximum sum of n consecutive
                elements in the array


                maxSubArray([1,2,3,4,5,6,7],3) 18
                maxSubArray([1,2],4) null
                maxSubArray([],2)null
                maxSubArray(arr,n) 
                approach:
                1. we will first take sum of the first n numbers
                2. This is our Window which we need to slide
                3. Save this in as MaxSum variable
                4. iterate through the array substract the element at left and add the element at right, save it as tempsum
                5. check if tempSum>maxSum if yes replace the max sum with tempSum
                6. Finally return Max sum
 */

function maxSubArraySum(arr, n) {
  if (arr.length < n) return null;
  let maxSum = 0;
  for (let i = 0; i < n; i++) {
    maxSum += arr[i];
  }
  let tempSum = maxSum;
  for (let i = n; i < arr.length; i++) {
    tempSum = tempSum + arr[i] - arr[i - n];
    console.log(maxSum, tempSum);
    if (tempSum > maxSum) {
      maxSum = tempSum;
    }
  }
  return maxSum;
}
console.log(maxSubArraySum([1, 2, 3, 4, 5, 6, 7], 3));
