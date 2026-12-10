
var arrayChange = function(nums, operations) {
    // Store each number and its current index
    let map = new Map();

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    // Perform all replacement operations
    for (let [oldNum, newNum] of operations) {
        let index = map.get(oldNum);

        // Replace old number with new number
        nums[index] = newNum;

        // Update the map
        map.delete(oldNum);
        map.set(newNum, index);
    }

    return nums;
};
