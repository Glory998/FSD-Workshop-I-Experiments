
const http = require("http");

let students = [
  { id: 1, name: "Aarav", age: 20 }
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  const url = new URL(req.url, "http://localhost");
  const path = url.pathname;

  // GET: Fetch all students
  if (req.method === "GET" && path === "/students") {
    res.writeHead(200);
    return res.end(JSON.stringify(students));
  }

  // POST: Add a new student
  if (req.method === "POST" && path === "/students") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        if (
          typeof data.name !== "string" ||
          !data.name.trim() ||
          !Number.isInteger(data.age) ||
          data.age <= 0
        ) {
          res.writeHead(400);
          return res.end(JSON.stringify({ message: "Invalid student data" }));
        }

        const newStudent = {
          id: Date.now(),
          name: data.name.trim(),
          age: data.age
        };

        students.push(newStudent);
        res.writeHead(201);
        res.end(JSON.stringify(newStudent));
      } catch {
        res.writeHead(400);
        res.end(JSON.stringify({ message: "Invalid JSON" }));
      }
    });

    return;
  }

  // PUT and DELETE: Find student by ID
  const match = path.match(/^\/students\/(\d+)$/);

  if (match && req.method === "PUT") {
    const id = Number(match[1]);
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const student = students.find(s => s.id === id);

        if (!student) {
          res.writeHead(404);
          return res.end(JSON.stringify({ message: "Student not found" }));
        }

        if (
          typeof data.name !== "string" ||
          !data.name.trim() ||
          !Number.isInteger(data.age) ||
          data.age <= 0
        ) {
          res.writeHead(400);
          return res.end(JSON.stringify({ message: "Invalid student data" }));
        }

        student.name = data.name.trim();
        student.age = data.age;

        res.writeHead(200);
        res.end(JSON.stringify(student));
      } catch {
        res.writeHead(400);
        res.end(JSON.stringify({ message: "Invalid JSON" }));
      }
    });

    return;
  }

  if (match && req.method === "DELETE") {
    const id = Number(match[1]);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
      res.writeHead(404);
      return res.end(JSON.stringify({ message: "Student not found" }));
    }

    students.splice(index, 1);
    res.writeHead(200);
    return res.end(JSON.stringify({ message: "Student deleted" }));
  }

  // Unknown route
  res.writeHead(404);
  res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});
