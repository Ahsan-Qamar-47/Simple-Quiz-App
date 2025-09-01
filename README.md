# Simple Quiz App

A simple, interactive quiz application built with HTML, CSS, and JavaScript. Test your knowledge with a variety of questions and track your score!

![Test Page Screen](images/testPageScreen.png)

![The MCQ Answer Screen](images/theMcqAnswerSheet.png)

![The Result Screen](images/resultScreen.png)
---

## Table of Contents
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [License](#license)

---

## Features
- **Interactive Quiz:** Answer multiple-choice questions and get instant feedback.
- **Score Tracking:** Keep track of your score as you progress through the quiz.
- **Responsive Design:** Works on both desktop and mobile devices.
- **Play Again:** Restart the quiz at any time to try again.

---

## Technologies Used
- **HTML5:** Structure of the quiz.
- **CSS3:** Styling and layout.
- **JavaScript:** Logic and interactivity.

---

## Installation
1. **Clone the Repository:**
   ```bash
   git clone https://github.com/your-username/simple-quiz-app.git

2. **Navigate to the Project Directory:**
   ```bash
   cd simple-quiz-app

3. **Open the Project:**

    * Open the index.html file in your preferred web browser.

---
## Usage


### 1. Start the Quiz:

* The quiz starts automatically when you open the page.


### 2. Answer Questions:

* Click on the answer you think is correct.
* Correct answers are highlighted in green, and incorrect answers in red.


### 3. Move to the Next Question:

* Click the "Next" button to proceed to the next question.


### 4. View Your Score:

* After the last question, your score is displayed.


### 5. Play Again:

* Click the "Play Again" button to restart the quiz.

---


## Project Structure
```
simple-quiz-app/
├── index.html      # Main HTML file
├── style.css       # CSS styles
└── script.js       # JavaScript logic
```

---

## Customization
### Add More Questions
Edit the questions array in script.js to add or modify quiz questions:
 ```const questions = [
    {
        question: "Your question here?",
        answers: [
            { text: "Answer 1", correct: false },
            { text: "Answer 2", correct: true },
            { text: "Answer 3", correct: false },
            { text: "Answer 4", correct: false }
        ]
    },
    // Add more questions here
];
```
---
### Change Styling
Edit style.css to customize colors, fonts, and layout.

---

## License
This project is open-source and available under the MIT License.

---
