
class Solution {
public:
    int isEulerCircuit(vector<vector<int>>& adj) {
        int n = adj.size();

        int odd = 0;
        int start = -1;

        // Step 1: Count odd-degree vertices
        for (int i = 0; i < n; i++) {
            if (adj[i].size() % 2 != 0) {
                odd++;
            }

            if (!adj[i].empty()) {
                start = i;
            }
        }

        // Step 2: Check connectivity
        vector<bool> visited(n, false);
        vector<int> st;

        if (start != -1) {
            st.push_back(start);
            visited[start] = true;

            while (!st.empty()) {
                int node = st.back();
                st.pop_back();

                for (int neighbor : adj[node]) {
                    if (!visited[neighbor]) {
                        visited[neighbor] = true;
                        st.push_back(neighbor);
                    }
                }
            }
        }

        // Step 3: All vertices with edges must be connected
        for (int i = 0; i < n; i++) {
            if (!adj[i].empty() && !visited[i]) {
                return 0;
            }
        }

        // Step 4: Determine Euler Path or Circuit
        if (odd == 0) {
            return 2;
        }
        else if (odd == 2) {
            return 1;
        }

        return 0;
    }
};
