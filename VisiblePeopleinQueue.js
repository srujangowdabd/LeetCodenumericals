
var canSeePersonsCount = function(heights) {
    let n = heights.length;
    let answer = new Array(n).fill(0);
    let stack = [];

    for (let i = n - 1; i >= 0; i--) {

        // Count all shorter people
        while (
            stack.length > 0 &&
            heights[stack[stack.length - 1]] < heights[i]
        ) {
            stack.pop();
            answer[i]++;
        }

        // Count the first taller person, if present
        if (stack.length > 0) {
            answer[i]++;
        }

        // Push current person
        stack.push(i);
    }

    return answer;
};
