const path = require("path");

function validateFile(filename) {
  const allowed = [".jpg", ".png", ".pdf"];

  const ext = path.extname(filename).toLowerCase();

  if (allowed.includes(ext)) {
    console.log("File Accepted");
  } else {
    console.log("Invalid File Type");
  }
}

// Test
validateFile("resume.pdf");
validateFile("image.jpg");
validateFile("virus.exe");