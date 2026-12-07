class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let map = {
            '}':'{',
            ']':'[',
            ')':'('
        }
        let output = [];

        for(let ch of s) {
            if(map[ch]) {
                if(output.pop(ch) !== map[ch]) {
                    return false;
                }
            } else {
                output.push(ch);
            }

        }
        return output.length === 0;
    }
}
