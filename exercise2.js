const fs = require("fs");
const path = require("path");

const userId = "user101";

// Create upload path
const uploadPath = path.join(__dirname, "uploads", userId);

// Create folder (recursive)
fs.mkdirSync(uploadPath, { recursive: true });

// Create file
const filePath = path.join(uploadPath, "profile.txt");

fs.writeFileSync(filePath, "Dummy profile content");

console.log("File saved at:", path.resolve(filePath));