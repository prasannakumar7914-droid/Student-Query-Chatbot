
# 🎓 Student Query Chatbot

### AI-Based Student Support System | Python | Flask | Web Development

<p align="center">
  A rule-based chatbot that helps students get answers to common college-related questions through an interactive web interface.
</p>

---

## 📌 About the Project

The **Student Query Chatbot** is a web-based application developed using Python and Flask as part of my Minor Project during my online Artificial Intelligence internship at **Topgrade Innovation**.

The chatbot allows students to enter questions about college information and receive relevant predefined answers automatically.

It uses rule-based logic, keyword matching, text processing, and a JSON knowledge base to understand user questions and generate responses.

## 🎯 Project Goal

The main goal is to simplify access to college-related information by developing an interactive chatbot that can answer common student queries.

### Project Objectives

- Provide quick answers to frequently asked student questions.
- Reduce repetitive enquiries handled by college staff.
- Make college information easily accessible through a web interface.
- Implement basic NLP concepts using text processing and pattern matching.
- Develop a functional chatbot using Python and web technologies.
- Understand the integration of frontend and backend components.

## 🛠️ Tools & Technologies Used

| Technology | Application |
|---|---|
| Python | Backend programming and chatbot logic |
| Flask | Web application and API development |
| HTML5 | Chatbot webpage structure |
| CSS3 | Interface design, styling and animations |
| JavaScript | Chat interactions and frontend functionality |
| JSON | Question-and-answer dataset |
| Regular Expressions (Regex) | Text cleaning and processing |
| VS Code | Development environment |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Desktop | Repository management |

## 💻 Implementation & Code Explanation

### 1. Python – `app.py`

The Flask backend handles communication between the frontend and chatbot logic.

- Creates the Flask application.
- Displays the chatbot webpage.
- Defines the `/chat` POST API endpoint.
- Receives user messages in JSON format.
- Calls the chatbot response function.
- Returns the generated response to the frontend.

### 2. Python – `chatbot.py`

This file contains the main chatbot processing logic.

The implementation uses:

- Text normalization through lowercase conversion.
- Regular expressions to remove unnecessary characters.
- Stop-word removal.
- Word-based question matching.
- Matching score calculation.
- A threshold-based response selection.
- A fallback response for unmatched questions.

The chatbot compares the words in the user's question with predefined questions and selects the answer with the highest matching score when it meets the configured threshold.

### 3. JSON – `questions_answers.json`

This file acts as the chatbot's knowledge base.

It stores predefined questions and corresponding answers for different college-related topics.

### 4. HTML – `index.html`

Creates the chatbot's webpage structure and chat interface.

### 5. CSS – `style.css`

Controls the visual appearance, layout, colors, animations, and styling.

### 6. JavaScript – `script.js`

Handles frontend interactions, including:

- Sending messages to the Flask backend.
- Displaying chatbot responses.
- Handling chat interactions.
- Showing the typing indicator.
- Clearing chat messages.

## 📚 Supported Query Categories

The chatbot supports predefined questions related to:

1. Courses
2. Fees
3. College timings
4. Admission
5. Eligibility
6. Contact information
7. College location
8. Hostel facilities
9. Library
10. Transportation
11. Laboratories
12. Holidays
13. Greetings and general interactions

## 🔄 System Workflow

```text
       Student
          |
          v
   Enters a Question
          |
          v
  HTML + JavaScript
          |
          v
    Flask Backend
       app.py
          |
          v
  Chatbot Processing
     chatbot.py
          |
          v
  Text Preprocessing
          |
          v
  Question Matching
          |
          v
   JSON Knowledge Base
          |
          v
  Matching Score Check
          |
       /     \
      /       \
   Match     No Match
     |           |
     v           v
  Answer     Fallback
     |           |
     \           /
      \         /
       v       v
    Display Response
```

## 📊 Project Results & Output

The project was successfully implemented as a functional web-based chatbot.

### Achieved Results

- Successfully developed a Flask-based chatbot application.
- Integrated the frontend with the Python backend.
- Implemented a predefined question-and-answer knowledge base.
- Developed text preprocessing and rule-based matching logic.
- Enabled automatic responses for supported student queries.
- Implemented fallback responses for unmatched questions.
- Added an interactive chat interface.
- Implemented a typing indicator and clear chat functionality.
- Tested the chatbot with different types of student questions.

### Final Outcome

The completed application demonstrates how a rule-based chatbot can simplify access to frequently requested college information.

It also demonstrates practical implementation of Python programming, web development, JSON data handling, and basic NLP concepts.

*Note: This project uses predefined data and rule-based matching. It is not a trained machine-learning model, and its responses depend on the available dataset.*

## 📂 Project Structure

```text
Student-Query-Chatbot/
│
├── app.py
├── chatbot.py
├── questions_answers.json
├── requirements.txt
├── README.md
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── certificates/
    ├── Internship_Offer_Letter.pdf
    ├── Internship_Certificate.pdf
    ├── Training_Certificate.pdf
    ├── Credit_Certificate.pdf
    ├── Letter_of_Recommendation.pdf
    └── Placement_Guidance_Certificate.pdf
```

## ⚙️ Installation & Execution

### Prerequisites

- Python 3.x
- pip
- VS Code or another code editor
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project

```bash
cd Student-Query-Chatbot
```

### Step 3: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 4: Activate the Environment

For Windows:

```bash
venv\Scripts\activate
```

### Step 5: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 6: Run the Application

```bash
python app.py
```

### Step 7: Access the Application

Open your browser:

```text
http://127.0.0.1:5000
```

## 💼 Internship Experience

### Artificial Intelligence Intern – Topgrade Innovation

| Detail | Information |
|---|---|
| Organization | Topgrade Innovation |
| Internship Mode | Online |
| Domain | Master The Art Of Artificial Intelligence |
| Technical Domain | Artificial Intelligence – Industrial Applications |
| Start Date | 10 August 2026 |
| Completion Date | 14 October 2026 |
| Minor Project | Student Query Chatbot |
| Status | Successfully Completed |

This project was assigned as the Minor Project during my online Artificial Intelligence internship.

During the internship, I worked on developing a practical chatbot application and applying programming and problem-solving skills to complete the assigned project tasks.

### Internship Recognition

My Letter of Recommendation from Topgrade Innovation recognizes my:

- Technical knowledge.
- Problem-solving abilities.
- Professional discipline.
- Commitment to assigned responsibilities.
- Accuracy, quality, and dedication in project tasks.

The internship completion and credit certificates also recognize successful completion of the internship.

### 📜 Certificates & Documents

Internship documents are available in the `certificates/` directory:

- Internship Offer Letter
- Internship Completion Certificate
- Training Certificate
- Internship Credit Certificate
- Letter of Recommendation
- Placement Guidance & Career Development Certificate

## 🚀 Future Enhancements

- Integrate more advanced NLP techniques.
- Improve question matching and response accuracy.
- Add machine-learning-based intent recognition.
- Connect a database for dynamic college information.
- Develop an administrator dashboard.
- Add multilingual chatbot support.
- Deploy the application for public access.

## 👨‍💻 Developer

**Eda Prasanna Kumar**

Artificial Intelligence Intern | Student Developer

## 📄 License

Developed for educational purposes as part of an Artificial Intelligence internship project.

---

<p align="center">
  <b>Student Query Chatbot</b><br>
  Making College Information Easier to Access.
</p>
