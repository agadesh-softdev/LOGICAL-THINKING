let nums = [10, 20, 30, 40, 50];
let target = 50;

let sum = function (nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
};
console.log(sum(nums, target));

// return the index of the two number when its sum is equal to target