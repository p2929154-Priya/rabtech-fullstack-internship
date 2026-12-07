# Task 02 – Repository Architecture

## 1. Project Overview
This repository follows a monorepo structure for developing and maintaining a full-stack web application.

## 2. Architecture Boundaries

- **Client:** Handles the user interface, HTML, CSS, JavaScript, and user interactions.
- **Server:** Handles backend logic, API endpoints, and data processing.
- **Docs:** Stores project documentation, setup guides, and architecture notes.
- **Tests:** Stores test cases and quality checks.
- **Task folders:** Store the deliverables for each internship task.

Each section has a separate responsibility to maintain clear separation of concerns.

## 3. Repository Structure

```text
rabtech-fullstack-internship/
├── task-02/
│   ├── audit-report.md
│   └── README.md
├── task-03/
├── task-04/
├── task-05/
├── task-06/
├── client/
│   └── README.md
├── server/
│   └── README.md
├── docs/
│   └── README.md
├── tests/
│   └── README.md
└── README.md
```

## 4. Local Setup

### Requirements
- Git
- A code editor such as Visual Studio Code
- A modern web browser

### Setup Steps
1. Clone the repository:
   `git clone YOUR_REPOSITORY_URL`
2. Open the project folder in Visual Studio Code.
3. Open the relevant task folder.
4. Follow the task-specific instructions to run the application.

No backend or frontend dependencies are required for the current audit documentation.

## 5. First Vertical Feature Slice

The first planned feature slice is a **Dashboard Overview**.

1. Client: Display the dashboard interface.
2. Server: Provide dashboard data through an API.
3. Data: Return sample dashboard information.
4. Testing: Verify that the dashboard displays the received data correctly.

This slice connects the frontend, backend, and testing responsibilities.

## 6. Architecture Principles
- Separation of concerns
- Reusable components
- Maintainable code
- Responsive design
- Clear documentation
- Testability

## 7. Conclusion
The monorepo provides an organized foundation for the internship tasks. The folders will be populated as the application features are implemented.
