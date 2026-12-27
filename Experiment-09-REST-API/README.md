
# Experiment 09: Developing a REST API Using Express and MongoDB

## Aim
To develop a REST API using Express.js and MongoDB to perform CRUD operations on student records.

## Objectives
- Connect Express application with MongoDB using Mongoose.
- Create REST API endpoints for student records.
- Perform Create, Read, Update and Delete operations.
- Test API endpoints using Postman.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- dotenv

## Student Schema
- rollNo
- name
- age
- branch

## API Endpoints

| Method | Endpoint | Operation |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | Get all students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Installation and Execution

1. Install dependencies:
   `npm install`

2. Create a `.env` file with:
   `PORT=3000`
   `MONGODB_URI=mongodb://127.0.0.1:27017/studentDB`

3. Start the server:
   `npm start`

4. Test all endpoints using Postman.

## Testing Results
- POST: Student record created successfully (201 Created).
- GET: All student records retrieved successfully (200 OK).
- PUT: Student record updated successfully (200 OK).
- DELETE: Student record deleted successfully (200 OK).

## Conclusion
Successfully developed and tested a REST API using Express.js and MongoDB. All four CRUD operations were performed successfully using Postman.
