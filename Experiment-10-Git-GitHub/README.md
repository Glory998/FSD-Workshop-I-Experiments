# Experiment 10: Version Control and GitHub Submission

## Aim
To push the MongoDB and Express REST API project to GitHub with a proper README.md, .gitignore file and clean folder structure.

## Objectives
- Understand repository, commit, branch and remote.
- Manage a local Git repository.
- Push the project to GitHub without exposing secrets.
- Document project setup and API endpoints.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Git and GitHub
- Postman

## Project Features
- Add a student record.
- Retrieve all student records.
- Update student details.
- Delete a student record.
- Connect Express with MongoDB.

## Folder Structure
```text
FSD-Workshop-I-Experiments/
├── Experiment-09-REST-API/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └──    .env (local only - not uploaded to GitHub)
├── Experiment-10-Git-GitHub/
│   └── README.md
├── output/
└── .gitignore
```

## Installation and Setup
1. Install Node.js and MongoDB.
2. Open the Experiment-09-REST-API folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

5. Start the server:

```bash
node server.js
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check API status |
| POST | /students | Add a student |
| GET | /students | Get all students |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## Testing
All API endpoints were tested using Postman.

- POST: Student record created successfully.
- GET: Student records retrieved successfully.
- PUT: Student details updated successfully.
- DELETE: Student record deleted successfully.

## Git Commands Used

```bash
git status
git add .
git commit -m "Experiment 10: Version Control and GitHub Submission"
git push origin main
```

## Security
- `.env` and `node_modules` are excluded using `.gitignore`.
- Database credentials and passwords are not uploaded to GitHub.

## Result
Successfully documented the MongoDB and Express REST API project and verified its version control and GitHub submission.
