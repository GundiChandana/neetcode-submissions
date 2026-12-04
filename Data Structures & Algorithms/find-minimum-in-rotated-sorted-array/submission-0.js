class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let left = 0;
        let right = nums.length-1;
        let least = nums[0];
        while(left<=right) {
            if(nums[left]<=nums[right]) {
                least = Math.min(least, nums[left]);
                break;
            }
            let mid = Math.floor((left + right)/2);
            least = Math.min(least, nums[mid]);
            if(nums[mid]>=nums[left]) {
                left = mid +1;
            } else {
                right = mid-1;
            }
        }
        return least;
    }
}
