# militarychoices
CAC2026
# MilitaryChoices

> An interactive financial planning simulator that helps users explore how life decisions can shape long-term financial outcomes for military members and their families.

**Live Demo:** https://militarychoices.org

---

## Overview

MilitaryChoices is an educational web application designed to improve financial literacy through simulation.

Rather than telling users what decisions they should make, the application allows them to build different life scenarios and immediately visualize how those choices affect monthly cash flow and long-term investment growth.

Users begin by selecting a military career path, then create a timeline of major life decisions such as:

- Education

- Housing

- Vehicle purchases

- Marriage

- Children

- Military transition

- Emergency expenses

As decisions are added or modified, the simulator automatically recalculates financial projections, allowing users to compare different life paths and understand long-term tradeoffs.

The application also includes an AI-powered mentor that provides educational observations and reflection questions based on the scenario being explored.

---

## Why MilitaryChoices?

More than 200,000 Americans enter military service each year. Many begin making significant financial decisions at a relatively young age.

MilitaryChoices was created to help:

- High school students

- JROTC programs

- ROTC programs

- Students considering military service

- Service members

- Military families

- Financial literacy educators

understand how everyday decisions can influence financial outcomes over decades.

The simulator focuses on **financial education**, not financial advice.

---

## Features

### Interactive Scenario Builder

Create personalized life scenarios using a drag-and-drop interface.

### Multiple Career Paths

Compare financial outcomes between:

- Enlisted

- Officer

career paths.

### Dynamic Financial Modeling

Every decision immediately updates:

- Monthly cash flow

- Long-term investment balance

- Financial summary

allowing users to see the impact of each choice in real time.

### Scenario Comparison

Save multiple scenarios and compare:

- Different career paths

- Different housing decisions

- Different vehicle choices

- Timing of purchases

- Emergency events

### AI Financial Mentor

An integrated AI mentor reviews the scenario and provides:

- Educational observations

- Potential risks

- Tradeoffs

- Reflection questions

to encourage discussion and critical thinking.

### Browser-Based

No installation required.

Runs entirely in a web browser.

---

## Technology Stack

### Frontend

- HTML5

- CSS3

- Vanilla JavaScript

### Backend

- Node.js

- Express.js

### AI

- OpenAI API

### Storage

- Browser Local Storage for saved scenarios

---

## Project Structure

```

/

├── index.html              # Main application

├── style.css               # UI styling

├── script.js               # Client-side logic

├── server.js               # Express backend

├── /api                    # AI mentor endpoint

├── /assets                 # Images and icons

└── README.md

```

*(Folder names may vary slightly depending on the current version.)*

---

## Running Locally

### Clone the repository

```bash

git clone https://github.com/yourusername/militarychoices.git

```

### Install dependencies

```bash

npm install

```

### Configure environment variables

Create a `.env` file:

```text

OPENAI_API_KEY=your_api_key_here

```

### Start the server

```bash

npm start

```

or

```bash

node server.js

```

Open:

```

http://localhost:3000

```

---

## Educational Goals

MilitaryChoices is intended to help users:

- Understand financial tradeoffs

- Compare alternative life paths

- Explore long-term planning

- Recognize the impact of recurring expenses

- Learn through experimentation rather than memorization

The simulator encourages exploration instead of prescribing one "correct" financial path.

---

## Intended Audience

MilitaryChoices is designed for:

- High school students

- JROTC programs

- ROTC programs

- Military readiness programs

- Service members

- Military families

- Financial literacy classrooms

- Community education programs

---

## Educational Disclaimer

MilitaryChoices is an educational simulator.

It does **not** provide financial, legal, tax, or investment advice.

Income, expenses, investment growth, and other financial projections are simplified estimates intended to support learning and discussion. Actual outcomes vary based on individual circumstances, military policies, market performance, taxes, inflation, and many other factors.

The AI Mentor provides educational feedback only and should not replace advice from qualified financial professionals or official military resources.

---

## Documentation

A complete **User Guide & Educator Handbook** is included with the project.

The guide contains:

- Getting Started

- Building scenarios

- Understanding projections

- AI Mentor usage

- Classroom discussion guide

- Lesson plans

- Frequently Asked Questions

- Facilitator resources

---

## Future Enhancements

Planned improvements include:

- Additional military career paths

- More life event simulations

- Expanded educator resources

- Additional financial readiness scenarios

- Enhanced AI mentoring capabilities

- Improved classroom analytics

---

## Contributing

Suggestions, bug reports, and educational feedback are welcome.

If you would like to contribute:

1. Fork the repository

2. Create a feature branch

3. Commit your changes

4. Submit a Pull Request

---

## License

This project is released under the MIT License.

---

## Acknowledgments

MilitaryChoices was developed as an educational project to promote financial literacy, long-term planning, and informed decision-making for students exploring military careers and the financial choices that follow.

Special thanks to the educators, military families, mentors, and organizations whose feedback has helped improve the simulator.

---

## Website

https://militarychoices.org
