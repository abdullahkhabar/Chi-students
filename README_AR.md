# UniReg — University Course Registration System

## Technologies
- HTML: page structure
- CSS: layout, styling, responsive design
- JavaScript: application logic and validation
- LocalStorage: saves records in the current browser

## Run
1. Extract the ZIP file.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Add a student from **Students**.
4. Register that student in a course from **Registrations**.

## Main features
- Dashboard with student, course, and registration counts.
- Add and search students.
- Display available courses.
- Register students in courses.
- Prevent duplicate student IDs, emails, and course registrations.

## Software engineering summary
Problem: Manual course registration can be difficult to organize and may create duplicate records.
Solution: A simple web interface to manage students, courses, and course registrations.

Functional requirements:
1. View courses.
2. Add student details.
3. Register a student in a course.
4. View student and registration records.
5. Reject duplicate IDs, emails, and registrations.

Non-functional requirements:
- Simple user interface.
- Responsive layout.
- Input validation.
- Data persistence in the browser.

Note: This is a front-end educational demo. LocalStorage is not a central database and does not provide real user authentication. A production system needs a backend and shared database.
