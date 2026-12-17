# 🖱️ Motor Movement – Fitts's Law Interactive Lab

## 📌 Project Overview
Motor Movement – Fitts's Law is an interactive web-based experiment designed to demonstrate **Fitts's Law**, a principle of human-computer interaction (HCI) that describes the relationship between the distance to a target, its size, and the time required to reach and select it.

Users interact with randomly generated targets by clicking them. The application records movement time, distance, target size, and Index of Difficulty (ID) for each successful click. At the end of the experiment, it displays a summary of the results along with a detailed performance table.

## ✨ Features

- **Interactive Experiment:** Click randomly generated targets within the game area.
- **Random Target Generation:** Targets appear at random positions with varying sizes.
- **Movement Time Tracking:** Measures the time taken to click each target in milliseconds.
- **Distance Calculation:** Calculates the distance between consecutive target positions in pixels.
- **Index of Difficulty (ID):** Calculates the difficulty of each movement using Fitts's Law.
- **Live Statistics:** Displays time, distance, difficulty, and score during the experiment.
- **Performance Tracking:** Records the results of every successful target click.
- **Final Results:** Displays total time, total distance, final score, and a detailed experiment table.
- **Game Controls:** Provides Start, End, Reset, and OK buttons to manage the experiment.

## 🧮 Fitts's Law Formula

The application uses the Shannon formulation of Fitts's Law:

**Index of Difficulty (ID):**

\[
ID = \log_2\left(\frac{D}{W}+1\right)
\]

Where:
- **D:** Distance between the previous target position and the current target position (pixels).
- **W:** Width or size of the current target (pixels).
- **ID:** Index of Difficulty, measured in bits.

A higher ID indicates a more difficult movement because the target is relatively smaller or farther away.

## ⚙️ How It Works

1. Click the **Start** button to begin the experiment.
2. A circular target appears at a random position inside the game area.
3. Click the target to record the movement time.
4. The application calculates the distance from the previous target position and determines the Index of Difficulty.
5. The score increases after every successful click.
6. A new target appears automatically after each successful click.
7. Click **End** to stop the experiment and view the final results.
8. The results panel displays total time, total distance, final score, and a detailed table containing individual trial results.
9. Click **OK** to return to the experiment screen.
10. Use **Reset** to clear the current experiment data and start again.

## 📊 Results Table

The experiment records the following information for each successful click:

| Column | Description |
|---|---|
| # | Trial number |
| Time | Time taken to click the target (ms) |
| Distance | Distance from the previous target position (px) |
| Size | Size of the target (px) |
| ID | Calculated Index of Difficulty (bits) |

## 🛠️ Technologies Used

- **HTML5:** Structures the experiment interface.
- **CSS3:** Styles the application and its visual elements.
- **JavaScript:** Implements target generation, click detection, calculations, time tracking, and result management.
- **DOM Manipulation:** Dynamically creates targets and updates experiment statistics and results.

## 🚀 How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code or another code editor.
3. Open `index.html` in any modern web browser.
4. Click **Start** to begin the experiment.

No additional software installation or server configuration is required.
