/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
  let result = null;
  let count = 0;
  for (num of nums) {
    if (count === 0) {
      result = num;
    }
    count += num === result ? 1 : -1;
  }
  return result;
};

console.log(majorityElement([1, 1, 1, 2, 2, 2, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2]));
