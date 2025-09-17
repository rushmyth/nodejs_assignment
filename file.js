// file.js
const fs = require("fs").promises;

async function createFile() {
  try {
    await fs.writeFile("demo.txt", "This file is created using async/await!");
    console.log("File created successfully!");
  } catch (err) {
    console.error("Error:", err);
  }
}

createFile();
