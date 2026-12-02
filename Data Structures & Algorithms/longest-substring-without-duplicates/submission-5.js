class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let map = new Map();
        let left = 0;
        let length = 0;
        let maxLength = 0;
        for(let right=0; right<s.length;right++) {
            while((map.has(s[right])) && (map.get(s[right])>=left)) {
                left++;
            }
            maxLength = Math.max(right-left+1, maxLength);
            map.set(s[right], right);
            
        }
        return maxLength;
    }
}
