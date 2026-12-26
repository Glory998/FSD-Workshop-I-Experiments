# Experiment 7: MongoDB Database and Collection Setup

## Aim
To create a MongoDB database named `studentDB` and a collection named `students`.

## Objectives
- Understand database, collection, and document.
- Connect to MongoDB using Mongosh.
- Create and inspect a database and collection.
- Insert and retrieve student records.

## Software Requirements
- Windows 11
- MongoDB Server
- MongoDB Shell (Mongosh)

## Procedure
1. Open PowerShell and connect to MongoDB using `mongosh`.
2. Switch to the database using `use studentDB`.
3. Create a collection named `students`.
4. Insert a sample student record.
5. Retrieve the inserted record using `find()`.
6. Verify the database using `show dbs`.
7. Verify the collection using `show collections`.

## Commands Used

```javascript
use studentDB

db.createCollection("students")

db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})

db.students.find()

show dbs

show collections
```

## Result
Successfully created the `studentDB` database