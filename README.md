# Online Quiz Maker

A full-stack quiz application where users can register, log in, create quizzes, browse available quizzes, take quizzes, and get instant feedback on their scores. The project uses a React frontend with Vite and a Node.js/Express backend with MongoDB, which is a common stack for MERN-style quiz applications.[1][2]

## Features

- User registration and login with JWT-based authentication.
- Home page with navigation to create or take quizzes.
- Quiz listing page to browse available quizzes.
- Quiz creation form with multiple-choice questions and correct answers.
- Quiz-taking interface with one question at a time.
- Immediate answer feedback with green for correct and red for incorrect selections.
- Final score display, such as marks out of 15.
- Responsive interface for desktop and mobile devices.

## Tech Stack

| Layer          | Technology                              |
| -------------- | --------------------------------------- |
| Frontend       | React, Vite, React Router, Tailwind CSS |
| Backend        | Node.js, Express.js                     |
| Database       | MongoDB, Mongoose                       |
| Authentication | JWT, bcryptjs                           |
| API Client     | Axios                                   |

## Project Structure

```bash
quiz-maker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── .gitignore
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd quiz-maker
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
npm install axios
```

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_generated_secret_key
```

`MONGO_URI` must be a valid MongoDB connection string starting with `mongodb://` or `mongodb+srv://`, and `JWT_SECRET` should be a separate random secret string rather than a database password.[3][4]

## Running the Project

### Start the backend

```bash
cd backend
npm run dev
```

### Start the frontend

```bash
cd frontend
npm run dev
```

The Vite development server usually runs on `http://localhost:5173/`, and the backend API usually runs on `http://localhost:5000/` in this setup.[5]

## Usage

### Register and log in

- Create a user account.
- Log in to access quiz creation features.

### Create a quiz

- Go to the create quiz page.
- Enter the quiz title and description.
- Add questions, four options for each question, and the correct answer.

### Take a quiz

- Open the quiz list page.
- Select a quiz.
- Answer one question at a time.
- Get color-based feedback for each answer and a final score at the end.

## Example Ready-Made Quiz

The project can also be configured with a built-in 15-question general knowledge quiz. In that version, users choose one answer from four options, correct answers can be highlighted in green, incorrect selections in red, and the final marks are shown out of 15, which follows common quiz-app interaction patterns used in React examples.[6][7]

## Git Ignore

A root `.gitignore` should ignore `node_modules`, `.env` files, and build folders such as `dist` and `build`, which is standard practice for Node.js and MERN projects.[8][9]

Example:

```gitignore
node_modules/
.env
.env.*
dist/
build/
```

## Common Issues

### MongoDB authentication failed

- Check that the MongoDB Atlas database username and password are correct.
- Make sure the password in `MONGO_URI` matches the database user credentials.
- Ensure special characters in the password are URL-encoded if necessary.[10][11][12]

### Axios import not found

- Run `npm install axios` inside the `frontend` folder because Vite must resolve the package from the frontend project itself.[13][5]

### Quiz not appearing on Take Quiz

- If a hardcoded quiz is used, route it with `/take` instead of `/take/:id`.
- If dynamic quizzes are used, make sure quizzes exist in MongoDB and the frontend route matches the backend data flow.[14][15]

## Future Improvements

- Add quiz categories.
- Add timers for questions.
- Save quiz history for each user.
- Add leaderboard support.
- Add admin controls for editing and deleting quizzes.
- Add image-based questions.
