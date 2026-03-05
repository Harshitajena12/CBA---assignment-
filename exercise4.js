const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.txt");

if (fs.existsSync(filePath)) {

  const parsed = path.parse(filePath);

  const backupName = `${parsed.name}_backup${parsed.ext}`;

  const backupPath = path.format({
    dir: parsed.dir,
    base: backupName
  });

  fs.copyFileSync(filePath, backupPath);

  fs.writeFileSync(filePath, "Updated content");

  console.log("Backup created and file updated.");

} else {

  fs.writeFileSync(filePath, "Default content");

  console.log("File created with default content.");
}