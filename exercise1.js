const fs = require("fs");
const path = require("path");

// Create logs folder path
const logsFolder = path.join(__dirname, "logs");

// Check if folder exists
if (!fs.existsSync(logsFolder)) {
  fs.mkdirSync(logsFolder);
}

// Get today's date
const today = new Date().toISOString().split("T")[0];

// Create file path
const filePath = path.join(logsFolder, `${today}.txt`);

// Append message
fs.appendFileSync(filePath, "Server started successfully\n");

console.log("Log file updated.");