# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Aim
To implement CRUD (Create, Read, Update and Delete) operations using the built-in HTTP module of Node.js.

## Steps to Run
1. Open the terminal in the Experiment-05-HTTP-CRUD folder.
2. Run the following command:

   ```bash
   node server.js
   ```

3. The server starts at `http://localhost:3001`.
4. Open Postman and test the following API routes.

## API Testing

### 1. GET Request
- Method: GET
- URL: `http://localhost:3001/students`
- Status: 200 OK
- Result: Fetches all student records.

### 2. POST Request
- Method: POST
- URL: `http://localhost:3001/students`
- Status: 201 Created
- Result: Adds a new student record.

### 3. PUT Request
- Method: PUT
- URL: `http://localhost:3001/students/{id}`
- Status: 200 OK
- Result: Updates the existing student record.

### 4. DELETE Request
- Method: DELETE
- URL: `http://localhost:3001/students/{id}`
- Status: 200 OK
- Result: Deletes the selected student record.

## Result
Successfully implemented and tested GET, POST, PUT and DELETE routes using Node.js HTTP module and Postman.