
var minimumAverageDifference = function(nums) {
    let n = nums.length;

    let totalSum = 0;
    for (let num of nums) {
        totalSum += num;
    }

    let leftSum = 0;
    let minDiff = Infinity;
    let answer = 0;

    for (let i = 0; i < n; i++) {
        leftSum += nums[i];

        let leftAvg = Math.floor(leftSum / (i + 1));

        let rightCount = n - i - 1;

        let rightAvg = 0;

        if (rightCount > 0) {
            rightAvg = Math.floor((totalSum - leftSum) / rightCount);
        }

        let diff = Math.abs(leftAvg - rightAvg);

        if (diff < minDiff) {
            minDiff = diff;
            answer = i;
        }
    }

    return answer;
};
