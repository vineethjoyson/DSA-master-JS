//ValidAnagram("CINEMA","ICEMAN")  true
//validAnagram("aaz","azz") false

function validAnagram(str1, str2) {
  if (str1.length != str2.length) {
    return false;
  }
  let frequencyStr1 = {};
  let frequencyStr2 = {};
  for (let key of str1.toLowerCase()) {
    frequencyStr1[key] = (frequencyStr1[key] || 0) + 1;
  }
  for (let key of str2.toLowerCase()) {
    frequencyStr2[key] = (frequencyStr2[key] || 0) + 1;
  }
  for (let key of str1) {
    if (frequencyStr1[key] != frequencyStr2[key]) {
      return false;
    }
  }
  return true;
}

//Different Method
function validAnagram2(str1, str2) {
  if (str1.length != str2.length) return false;
  let lookupObj = {};
  for (let x of str1.toLowerCase()) {
    lookupObj[x] = (lookupObj[x] || 0) + 1;
  }
  console.log(lookupObj);
  for (let x of str2.toLowerCase()) {
    if (!lookupObj[x]) {
      return false;
    } else {
      lookupObj[x]--;
    }
  }
  console.log(lookupObj);
  return true;
}

let a = { a: 0 };
console.log(!a["a"]);
// console.log(validAnagram("Listen", "Silent")); // true
// console.log(validAnagram("Hello", "Olelh")); // true
// console.log(validAnagram("Test", "Taste")); // false
// console.log(validAnagram2("Listen", "Silent")); // true
// console.log(validAnagram2("Hello", "Olelh")); // true
// console.log(validAnagram2("Test", "Taste")); // false
