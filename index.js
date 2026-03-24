// part 1

// 1

const fs = require("fs");
const { create } = require("node:domain");
const { createReadStream, createWriteStream } = require("node:fs");

// const fileData = fs.createReadStream("./index.txt", {
//   encoding: "utf-8",
//   highWaterMark: 16,
// });

// fileData.on("data", (chunk) => {
//   console.log(chunk);
// });

// 2

// const createFileData = fs.createWriteStream("./index2.txt", {
//   encoding: "utf-8",
// });

// fileData.pipe(createFileData);

// createFileData.on("finish", () => {
//   console.log("File copied using streams");
// });

// 3
// const zlib = require("node:zlib");

// const src = createReadStream("./index.txt");

// const dest = createWriteStream("./index3.txt");

// const gzip = zlib.createGzip();

// src.pipe(gzip).pipe(dest);
// console.log("file compressed");

// 4

const http = require("http");

let users = [
  { id: 1, name: "khaled", age: 22, email: "khaled@gmail.com" },
  { id: 2, name: "salma", age: 19, email: "salma@gmail.com" },
  { id: 3, name: "fatma", age: 18, email: "fatma@gmail.com" },
  { id: 4, name: "jana", age: 16, email: "jana@gmail.com" },
];

const server = http.createServer((req, res) => {
  if (req.url == "/user" && req.method == "POST") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk.toString();
    });
    req.on("end", () => {
      const userData = JSON.parse(data);
      const userExist = users.find((user) => user.email === userData.email);

      if (userExist) {
        res.writeHead(400, { "content-type": "application/json" });
        return res.end(JSON.stringify({ message: "email already exist" }));
      } else {
        users.push(userData);
        res.writeHead(201, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "user added successfully" }));
      }
      console.log(data);
    });
  } else if (req.url.startsWith("/user/") && req.method == "PATCH") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk.toString();
    });
    req.on("end", () => {
      const info = JSON.parse(data);
      const id = req.url.split("/")[2];
      const exist = users.find((u) => u.id === Number(id));

      if (exist) {
        exist.email = info.email ?? exist.email;
        exist.age = info.age ?? exist.age;
        exist.name = info.name ?? exist.name;

        res.writeHead(200, { "content-type": "application/json" });
        res.write(JSON.stringify(exist));
        res.end();
      } else {
        res.writeHead(400, { "content-type": "application/json" });
        res.write(JSON.stringify({ message: "User not found" }));
        res.end();
      }
    });
  } else if (req.url.startsWith("/user/") && req.method == "DELETE") {
    const id = req.url.split("/")[2];
    const userIndex = users.findIndex((u) => u.id === Number(id));
    if (userIndex !== -1) {
      users.splice(userIndex, 1);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "User deleted successfully" }));
    } else {
      res.writeHead(400, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "User not found" }));
    }
  } else if (req.url == "/user" && req.method == "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify(users));
    res.end();
  } else if (req.url.startsWith("/user/") && req.method == "GET") {
    const id = req.url.split("/")[2];
    const findUser = users.find((u) => u.id === Number(id));
    res.writeHead(200, { "content-type": "application/json" });
    res.write(JSON.stringify(findUser));
    res.end();
  } else {
    res.writeHead(400, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "User not found" }));
  }
});

server.listen(3000, () => console.log("Server running on port 3000"));

// part 3

// 1 : node بيكون شغال single thread  ف لو فيه عمليه تقيله مثلا مستني بيانات او حاجه بيعملها skip ولما تخلص بتروح على ال call back queue
// 2 : بتخلي node تشتغل على اي نظام سواء لينكس او ماك او ويندوز وكمان هي المسؤولة عن ال async code
// 3 الكود بيروح على ال call stack لو فيه حاجه هتاخد وقت بيسكبها على ما تخلص براحتها وبعدين ال event loop بيخلص بقيت العمليات في ال call stack ولما يلاقيها بثت فاضيه يرجع لل callback queue يشوف بقيت الحاجات اللي كانت بتاخد وقت
// 4 ال call stack دا المكان اللي بيتنفذ فيه الكود وال callback queue دا المكان اللي بتروح فيه العمليات اللي بتاخد وقت بس بعد ما تخلص وال event loop دا اللي بيشغل الاتنين بيفضل يلف على ال call stack واول ما يلاقيه بقا فاضي بيروح ينفذ العمليات اللي في ال callback queue
// 5  threads pool علشان ال node شغاله single thread ف لو فيه مهام تقيله بتروح لل single threads
// 6 ال blocking تنفيذ الكود بيقف خالص لحد ما العمليه دي تخلص لكن ال Non blocking بيودي المهام التقيله للخلفيه والكود مش بيقف
