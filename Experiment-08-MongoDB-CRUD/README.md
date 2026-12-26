# Experiment 8: MongoDB CRUD Operations Using mongosh

## Aim
To perform CRUD (Create, Read, Update, Delete) operations on a MongoDB collection using mongosh.

## Objectives
1. Insert multiple student documents into a collection.
2. Retrieve students using a comparison operator.
3. Update a student's age using the `$set` operator.
4. Delete a selected student record.

## Software Requirements
- MongoDB Server
- MongoDB Shell (mongosh)
- Windows 11

## Database and Collection
- Database: `studentDB`
- Collection: `students`

## Procedure

1. Connect to MongoDB using `mongosh`.
2. Switch to the database using `use studentDB`.
3. Insert five student records using `insertMany()`.
4. Display all records using `find()`.
5. Find students older than 20 using `$gt`.
6. Update Diya's age using `updateOne()` and `$set`.
7. Delete Ananya's record using `deleteOne()`.
8. Display the remaining records.

## Commands Used

```javascript
use studentDB

db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Ananya", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
])

db.students.find()

db.students.find({ age: { $gt: 20 } })

db.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
)

db.students.findOne({ rollNo: "CSE102" })

db.students.deleteOne({ rollNo: "CSE104" })

db.students.find()
```

## Result
Successfully performed MongoDB CRUD operations using mongosh. Five student records were inserted, students older than 20 were retrieved, Diya's age was updated from 21 to 22, and Ananya's record was deleted. Four records remained in the collection.

## Screenshots

Screenshots are stored in the root `output` folder:

1. `output/Experiment-08-Insert-Find.png`
2. `output/Experiment-08-Query-Greater-Than-20.png`
3. `output/Experiment-08-Update.png`
4. `output/Experiment-08-Delete.png`