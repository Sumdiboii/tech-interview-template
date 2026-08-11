#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <cmath>
#include <map>
#include <set>
#include <queue>
#include <stack>
#include <iomanip>
#include <unordered_map>
#include <unordered_set>
#include <numeric>
#include <climits>

using namespace std;

/**
 * Problem Statement: 
 * ->
 * 
 * Time Complexity: O(?)
 * Space Complexity: O(?)
 */



void solve() {
    int num1, num2;
    
    
    cin >> num1 >> num2;
    int result = num1 + num2;
    
    cout << result << "\n";
    
}



int main() {
    
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    
    if (cin >> t) {
        while (t--) {
            solve();
        }
    }

    return 0;
}