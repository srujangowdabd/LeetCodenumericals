
class Solution {
public:
    int getMinDiff(vector<int>& arr, int k) {

        int n = arr.size();

        // Step 1: Sort the array
        sort(arr.begin(), arr.end());

        // Step 2: Initial difference
        int ans = arr[n - 1] - arr[0];

        // Step 3: Try every possible dividing position
        for (int i = 1; i < n; i++) {

            // Cannot decrease height below zero
            if (arr[i] - k < 0)
                continue;

            // Calculate new minimum
            int mini = min(arr[0] + k, arr[i] - k);

            // Calculate new maximum
            int maxi = max(arr[i - 1] + k, arr[n - 1] - k);

            // Update minimum difference
            ans = min(ans, maxi - mini);
        }

        return ans;
    }
};
