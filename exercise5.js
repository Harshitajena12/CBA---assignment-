const fs = require("fs");
const path = require("path");

const tempFolder = path.join(__dirname, "temp");

const files = fs.readdirSync(tempFolder);

files.forEach(file => {

  const fullPath = path.join(tempFolder, file);

  if (path.extname(file) === ".tmp") {
    fs.unlinkSync(fullPath);
    console.log("Deleted:", file);
  }

});

console.log("Cleanup completed.");