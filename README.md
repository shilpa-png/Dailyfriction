 Daily-Life Friction Insight System
📌 Overview
The Daily-Life Friction Insight System is a lightweight web application designed to help users identify and analyze small, recurring daily problems (“frictions”) that negatively affect productivity, focus, and mental energy.

Instead of tracking tasks or habits, this project focuses on detecting hidden patterns in daily annoyances and surfacing insights that users often overlook.

❓ Problem Statement
People experience many small daily issues such as delays, distractions, or technical problems.
These issues are usually ignored or forgotten, but over time they accumulate and significantly impact daily routines.

Most existing applications focus on:

Tasks

Habits

Productivity goals

They do not help users understand:

What keeps going wrong again and again in daily life.

🎯 Objective
Log small daily-life frictions manually

Store data locally for privacy

Analyze recurring patterns

Identify the most impactful problems using frequency and severity

Present clear, simple insights to the user

🛠️ Features
Log daily frictions with:

Description

Category (Study, Travel, Technology, People, Health)

Time of day

Severity level (1–5)

Offline-first (uses browser LocalStorage)

Automatic pattern detection

Insight dashboard showing:

Most common recurring problem

Worst affected category

Worst time of day

Total frictions logged

🧠 How It Works
User manually logs a friction through a simple form.

Each friction is saved locally in the browser.

The system groups and counts recurring frictions.

An impact score is derived using frequency and severity.

Insights are displayed on a separate dashboard.

This approach focuses on awareness through data, not advice or motivation.

💻 Tech Stack
HTML – Structure

CSS – Styling

JavaScript – Logic and analysis

LocalStorage – Data persistence (no backend)

📂 Project Structure
bash
Copy code
daily-friction-insight/
│
├── index.html        # Friction logging page
├── insights.html     # Insights dashboard
├── style.css         # Styling
├── script.js         # Application logic
└── README.md
🚀 How to Run the Project
Open the project folder in VS Code

Install the Live Server extension

Right-click index.html → Open with Live Server

Log frictions and navigate to the Insights page

🔮 Future Enhancements
Group similar text inputs more intelligently (e.g., “bus late” vs “bus delayed”)

Weekly or monthly insight summaries

Optional backend for multi-user support

Data export functionality

📌 Why This Project Is Different
Focuses on problems, not tasks

Emphasizes pattern discovery

Offline-first and privacy-friendly

Inspired by real-world daily experiences

👤 Author
Kalavathi BS

