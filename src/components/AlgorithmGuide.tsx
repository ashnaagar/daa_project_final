import React from 'react';

const AlgorithmGuide: React.FC = () => {
    return (
        <div className="algorithm-guide">
            <h2>Algorithm Guide</h2>
            <h3>Longest Common Subsequence (LCS)</h3>
            <p>
                The Longest Common Subsequence (LCS) problem is a classic algorithmic problem
                that finds the longest subsequence common to two sequences. Unlike substrings,
                subsequences are not required to occupy consecutive positions within the original sequences.
            </p>
            <h3>Dynamic Programming Approach</h3>
            <p>
                The dynamic programming approach to solving the LCS problem involves breaking
                the problem down into smaller subproblems and storing the results of these subproblems
                to avoid redundant calculations. This method significantly reduces the time complexity
                compared to naive recursive solutions.
            </p>
            <h3>Greedy Approach</h3>
            <p>
                The greedy approach is another method that can be applied to certain problems,
                but it does not guarantee an optimal solution for the LCS problem. It makes
                locally optimal choices at each stage with the hope of finding a global optimum.
            </p>
        </div>
    );
};

export default AlgorithmGuide;