/* (1)
function logFileInfo() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}
logFileInfo();
 */
/* (2)
const path = require("path");
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf")); */
/* (3)
const path = require("path");
function newPath(obj) {
  return path.format(obj);
}
const file = {
  dir: "/folder", name: "app", ext: ".js"
};
console.log(newPath(file)); */
/* (4)
const path = require("path");
function ext(file) {
    return path.extname(file);
}
console.log(ext("/docs/readme.md"));
 */
/* (5)
const path = require("path");
function info(file) {
  let x = path.parse(file);
  return {
    Name: x.name , Ext: x.ext
  };
}
console.log(info("/home/app/main.js")); */
/* (6)
const path = require("path");

function check(file) {
    return path.isAbsolute(file);
}
console.log(check("/home/user/file.txt")); */
/* (7)
const path = require("path");
function join(a, b, c) {
  return path.join(a, b, c);
}
console.log(join("src", "components", "App.js"));  */
/* (8)
const path = require("path");
function full(file) {
  return path.resolve(file);
}
console.log(full("./index.js")); */
/* (9)
const path = require("path");
function join(a, b) {
  return path.join(a, b);
}
console.log(join("/folder1", "folder2/file.txt")); */
/* (10)
const fs = require("fs");
function del(file) {
  fs.unlink(file, (err) => {
    if (err) {
      console.log(err);
      return;
    }
    console.log("The file.txt is deleted.");
  });
}
del("./file.txt"); */
/* (11)
const fs = require("fs");

function createFold() {
    fs.mkdirSync("myFolder");
    console.log("Success");
}
createFold(); */
/* (12)
const EventEmitter = require("events");
const event = new EventEmitter();

event.on("start", () => {
  console.log("Welcome event triggered!");
});
event.emit("start"); */
/* (13)
const EventEmitter = require("events");
const event = new EventEmitter();

event.on("login", (name) => {
  console.log(`User logged in: ${name}`);
});
event.emit("login", "Ahmed"); */
/* (14)
const fs = require("fs");

function read(file) {
  const data = fs.readFileSync(file, "utf8");
  console.log("The file content =>", data);
}

read("./notes.txt"); */
/* (15)
const fs = require("fs");

function save(file, text) {
  fs.writeFile(file, text, (err) => {
    if (err) {
      console.log("Error");
      return;
    }

    console.log("Done");
  });
}
save("./async.txt", "Async save"); */
/* (16)
const fs = require("fs");

function check(path) {
  return fs.existsSync(path);
}
console.log(check("./notes.txt")); */
/* (17)
const os = require("os");

function info() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

console.log(info()); */
/* (18)
const fs = require("fs");

function read(file) {
  const stream = fs.createReadStream(file, {
    encoding: "utf8",
    highWaterMark: 5
  });
  stream.on("data", (chunk) => {
    console.log("Chunk:", chunk);
  });
}
read("./bdata.txt"); */
/* (19)
const fs = require("fs");

function copy(source, dest) {
  const read = fs.createReadStream(source);
  const write = fs.createWriteStream(dest);

  read.pipe(write);

  write.on("finish", () => {
    console.log("File copied using streams");
  });
}
copy("./source.txt", "./dest.txt"); */
/* (20)
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

function zip() {
  const read = fs.createReadStream("./data.txt");
  const gzip = zlib.createGzip();
  const write = fs.createWriteStream("./data.txt.gz");

  pipeline(read, gzip, write, (err) => {
    if (err) {
      console.log("Error");
      return;
    }
    console.log("File compressed successfully");
  });
}
zip(); */
