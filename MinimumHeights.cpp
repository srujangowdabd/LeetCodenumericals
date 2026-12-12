
class Solution {
public:
    vector<int> minHeightRoot(vector<vector<int>>& adj) {
        int n = adj.size();

        if (n <= 2) {
            vector<int> ans;
            for (int i = 0; i < n; i++) {
                ans.push_back(i);
            }
            return ans;
        }

        vector<int> degree(n);
        queue<int> q;

        // Step 1: Calculate degree of each node
        for (int i = 0; i < n; i++) {
            degree[i] = adj[i].size();

            // Step 2: Add leaf nodes to queue
            if (degree[i] == 1) {
                q.push(i);
            }
        }

        int remaining = n;

        // Step 3: Remove leaves level by level
        while (remaining > 2) {

            int size = q.size();
            remaining -= size;

            for (int i = 0; i < size; i++) {

                int leaf = q.front();
                q.pop();

                // Remove leaf from its neighbours
                for (int neighbour : adj[leaf]) {

                    degree[neighbour]--;

                    // New leaf found
                    if (degree[neighbour] == 1) {
                        q.push(neighbour);
                    }
                }
            }
        }

        // Step 4: Remaining nodes are the answer
        vector<int> ans;

        while (!q.empty()) {
            ans.push_back(q.front());
            q.pop();
        }

        return ans;
    }
};
