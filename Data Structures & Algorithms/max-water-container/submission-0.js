class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0;
        let right = heights.length-1;
        let area = 0;
        let maxArea = 0;
        while(left<=right) {
            if(heights[left]<heights[right]) {
                area = heights[left]*(right-left);
                left++;
            } else {
                area = heights[right]*(right-left);
                right--;
            }
            maxArea = Math.max(area, maxArea);
        }
        return maxArea;
    }
}
