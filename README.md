# LCS Visualizer (C++ → WebAssembly)

## Overview
The LCS Visualizer is an interactive web application that allows users to explore the Longest Common Subsequence (LCS) algorithm. It provides a dynamic environment to visualize the algorithm's workings, making it an educational tool for understanding dynamic programming concepts.

## Features
- **Algorithm Guide**: Learn about the LCS algorithm, dynamic programming, and greedy approaches through an informative guide.
- **Control Panel**: Manage user interactions with toggles for Trace Mode, Challenge Mode, and theme switching (dark/light).
- **Dynamic Programming Matrix Visualization**: Visualize the DP matrix with animations that highlight matching and mismatching characters.
- **Input Panel**: Input strings for LCS computation and manage multiple test cases.
- **Pseudocode Display**: View the pseudocode for the LCS algorithm, synchronized with the visualization for better understanding.

## Getting Started

### Prerequisites
- CMake
- Node.js and npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/lcs-visualizer.git
   cd lcs-visualizer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the C++ code:
   ```bash
   mkdir build
   cd build
   cmake ..
   make
   ```

### Running the Application
1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000`.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.