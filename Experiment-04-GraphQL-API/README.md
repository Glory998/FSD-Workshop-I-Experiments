# Experiment 04: Building a Basic GraphQL API

## Aim
To build a basic GraphQL API using GraphQL and Express integration.

## Objectives
- Understand GraphQL schema, types, queries and resolvers.
- Create a GraphQL endpoint using Express.
- Execute GraphQL queries and interpret JSON responses.

## Technologies Used
- Node.js
- Express.js
- GraphQL
- express-graphql

## Steps to Run
1. Open the experiment folder in VS Code.
2. Install dependencies using `npm install`.
3. Start the server using `node server.js`.
4. Open `http://localhost:4000/graphql` in the browser.
5. Execute the GraphQL queries in GraphiQL.

## Sample Queries

### 1. Fetch All Students
```graphql
query {
  students {
    id
    name
    age
    branch
  }
}
```

### 2. Fetch Student by ID
```graphql
query {
  student(id: "1") {
    name
    branch
  }
}
```

## Result
Successfully created and tested a GraphQL API using Express. The API returns all student records and individual student details based on ID.

## Output
Screenshots are available in the root `output` folder.