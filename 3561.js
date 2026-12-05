var resultingString = function(s) {
    let stack = [];

    for (let ch of s) {

        if (stack.length > 0) {

            let last = stack[stack.length - 1];

            let a = last.charCodeAt(0);
            let b = ch.charCodeAt(0);

            // Check consecutive characters (including a and z)
            if (
                Math.abs(a - b) === 1 ||
                Math.abs(a - b) === 25
            ) {
                stack.pop();
                continue;
            }
        }

        stack.push(ch);
    }

    return stack.join("");
};
