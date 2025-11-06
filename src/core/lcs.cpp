#include <iostream>
#include <vector>
#include <string>

class LCS {
public:
    static std::string computeLCS(const std::string& X, const std::string& Y) {
        int m = X.length();
        int n = Y.length();
        std::vector<std::vector<int>> L(m + 1, std::vector<int>(n + 1));

        // Build the LCS matrix
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (X[i - 1] == Y[j - 1]) {
                    L[i][j] = L[i - 1][j - 1] + 1;
                } else {
                    L[i][j] = std::max(L[i - 1][j], L[i][j - 1]);
                }
            }
        }

        // Backtrack to find the LCS
        int index = L[m][n];
        std::string lcs(index, '\0');
        int i = m, j = n;

        while (i > 0 && j > 0) {
            if (X[i - 1] == Y[j - 1]) {
                lcs[index - 1] = X[i - 1];
                i--;
                j--;
                index--;
            } else if (L[i - 1][j] > L[i][j - 1]) {
                i--;
            } else {
                j--;
            }
        }

        return lcs;
    }
};