class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums) {
        let n = nums.length
        let totalSum = n*(n+1)/2;
        let sum = 0;
        for(let num of nums) {
            sum = sum +num;
        }
        return totalSum-sum;

    }
}
