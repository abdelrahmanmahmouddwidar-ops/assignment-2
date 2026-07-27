/* (1)
function printLocation() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
} 

printLocation();
*/
/* (2)
const fileTools = require("path");

function extractName(fullPath) {
    return fileTools.basename(fullPath);
}

console.log(extractName("/user/files/report.pdf"));
*/
/* (3)
const pathTool = require("path");

function buildPath(pathInfo) {
    return pathTool.format(pathInfo);
}

const fileInfo = {
    dir: "/folder",
    name: "app",
    ext: ".js"
};

console.log(buildPath(fileInfo));
*/

/* (4)
const path = require("path");
function ext(file) {
    return path.extname(file);
}
console.log(ext("/docs/readme.md"));
 */
/* (5)
const pathUtil = require("path");

function getFileDetails(filePath) {
    let parsedFile = pathUtil.parse(filePath);

    return {
        Name: parsedFile.name,
        Ext: parsedFile.ext
    };
}

const sampleFile = "/home/app/main.js";

console.log(getFileDetails(sampleFile));
*/
/* (6)
const pathUtil = require("path");

function isFileAbsolute(filePath) {
    return pathUtil.isAbsolute(filePath);
}

console.log(isFileAbsolute("/home/user/file.txt"));
*/
/* (7)
const pathUtil = require("path");

function mergePath(folder, subFolder, fileName) {
    return pathUtil.join(folder, subFolder, fileName);
}

console.log(mergePath("src", "components", "App.js"));
*/
/* (8)
const pathUtil = require("path");

function getFullPath(relativePath) {
    return pathUtil.resolve(relativePath);
}

console.log(getFullPath("./index.js"));
*/
/* (9)
const pathUtil = require("path");

function combinePath(firstFolder, secondFolder) {
    return pathUtil.join(firstFolder, secondFolder);
}

console.log(combinePath("/folder1", "folder2/file.txt"));
*/
/* (10)
const fileSystem = require("fs");

function removeFile(filePath) {
    fileSystem.unlink(filePath, (error) => {
        if (error) {
            console.log(error);
            return;
        }

        console.log("The file.txt is deleted.");
    });
}

removeFile("./file.txt");
*/
/* (11)
const fileSystem = require("fs");

function makeFolder() {
    fileSystem.mkdirSync("myFolder");
    console.log("Success");
}

makeFolder();
*/
/* (12)
const Events = require("events");
const emitter = new Events();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});

emitter.emit("start");
*/
/* (13)
const Events = require("events");
const emitter = new Events();

emitter.on("login", (userName) => {
    console.log(`User logged in: ${userName}`);
});

emitter.emit("login", "Ahmed");
*/
/* (14)
const fileSystem = require("fs");

function displayFile(filePath) {
    const content = fileSystem.readFileSync(filePath, "utf8");
    console.log("The file content =>", content);
}

displayFile("./notes.txt");
*/
/* (15)
const fileSystem = require("fs");

function writeToFile(filePath, content) {
    fileSystem.writeFile(filePath, content, (error) => {
        if (error) {
            console.log("Error");
            return;
        }

        console.log("Done");
    });
}

writeToFile("./async.txt", "Async save");
*/
/* (16)
const fileSystem = require("fs");

function fileExists(filePath) {
    return fileSystem.existsSync(filePath);
}

console.log(fileExists("./notes.txt"));
*/
/* (17)
const systemInfo = require("os");

function getSystemDetails() {
    return {
        Platform: systemInfo.platform(),
        Arch: systemInfo.arch()
    };
}

console.log(getSystemDetails());
*/
/* (18)
const fileSystem = require("fs");

function streamFile(filePath) {
    const reader = fileSystem.createReadStream(filePath, {
        encoding: "utf8",
        highWaterMark: 5
    });

    reader.on("data", (part) => {
        console.log("Chunk:", part);
    });
}

streamFile("./bdata.txt");
*/
/* (19)
const fileSystem = require("fs");

function duplicateFile(sourcePath, destinationPath) {
    const inputStream = fileSystem.createReadStream(sourcePath);
    const outputStream = fileSystem.createWriteStream(destinationPath);

    inputStream.pipe(outputStream);

    outputStream.on("finish", () => {
        console.log("File copied using streams");
    });
}

duplicateFile("./source.txt", "./dest.txt");
*/

/* (20)
const fileSystem = require("fs");
const compression = require("zlib");
const { pipeline } = require("stream");

function compressFile() {
    const inputStream = fileSystem.createReadStream("./data.txt");
    const gzipStream = compression.createGzip();
    const outputStream = fileSystem.createWriteStream("./data.txt.gz");

    pipeline(inputStream, gzipStream, outputStream, (error) => {
        if (error) {
            console.log("Error");
            return;
        }

        console.log("File compressed successfully");
    });
}

compressFile();
*/