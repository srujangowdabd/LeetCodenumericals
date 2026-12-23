class Solution {
    public long appealSum(String s) {
        long ans = 0;
        long cur = 0;
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);

        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            cur += i - last[c];
            ans += cur;
            last[c] = i;
        }

        return ans;
    }
}
