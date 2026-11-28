
var generateParenthesis = function(n) {
    let result = [];

    function backtrack(current, open, close) {

        // If the string has 2*n characters
        if (current.length === 2 * n) {
            result.push(current);
            return;
        }

        // Add opening bracket if open < n
        if (open < n) {
            backtrack(current + "(", open + 1, close);
        }

        // Add closing bracket if close < open
        if (close < open) {
            backtrack(current + ")", open, close + 1);
        }
    }

    backtrack("", 0, 0);

    return result;
};
