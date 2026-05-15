// 1
let arr1 = [2, 4, 6];
let sum = 0;

for (let i = 0; i < arr1.length; i++) {
  sum += arr1[i];
}

console.log(sum / arr1.length);



// 2
let num = 35231;
let str = String(num);
let result = [];

for (let i = str.length - 1; i >= 0; i--) {
  result.push(Number(str[i]));
}

console.log(result);



// 3
let a = [1, 2, 2, 2, 3];
let b = [2];
let result2 = [];

for (let i = 0; i < a.length; i++) {
  if (!b.includes(a[i]) && !result2.includes(a[i])) {
    result2.push(a[i]);
  }
}

console.log(result2);



// 4
let arr2 = [10, 40, 20, 5, 30];
let max = 0;
let second = 0;

for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] > max) {
    second = max;
    max = arr2[i];
  } else if (arr2[i] > second && arr2[i] !== max) {
    second = arr2[i];
  }
}

console.log(second);



// 5
let words = ["mom", "car", "level", "dog"];
let result3 = [];

for (let i = 0; i < words.length; i++) {
  let reversed = "";

  for (let j = words[i].length - 1; j >= 0; j--) {
    reversed += words[i][j];
  }

  if (words[i] === reversed) {
    result3.push(words[i]);
  }
}

console.log(result3);



// 6
let arr3 = [4, 5, 6, 5, 4, 5];
let most = arr3[0];
let maxCount = 0;

for (let i = 0; i < arr3.length; i++) {
  let count = 0;

  for (let j = 0; j < arr3.length; j++) {
    if (arr3[i] === arr3[j]) {
      count++;
    }
  }

  if (count > maxCount) {
    maxCount = count;
    most = arr3[i];
  }
}

console.log(most);