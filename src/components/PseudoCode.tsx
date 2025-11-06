import React from 'react';

const PseudoCode: React.FC = () => {
    return (
        <div className="pseudo-code-container">
            <h2>Pseudocode for LCS Algorithm</h2>
            <pre>
                {`
function LCS(X, Y)
    m := length(X)
    n := length(Y)
    create a 2D array L of size (m+1) x (n+1)

    for i := 0 to m
        for j := 0 to n
            if i = 0 or j = 0
                L[i][j] := 0
            else if X[i-1] = Y[j-1]
                L[i][j] := L[i-1][j-1] + 1
            else
                L[i][j] := max(L[i-1][j], L[i][j-1])

    return L[m][n]
                `}
            </pre>
        </div>
    );
};

export default PseudoCode;