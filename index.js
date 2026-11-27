// 1- console.log( __filename , __dirname );

//==================================================

const path = require("path");

//2- function getFilename(pathfile){
//     return path.basename(pathfile);
// }

// console.log(getFilename(__filename));

//==================================================

// 3- const path = require('path');
// pathfile = { dir:"/folder", name:"app", ext:".js"};

// newpath = path.format(pathfile);
// console.log(newpath);

//==================================================

// 4- const path = require('path');
// const pathurl = "/docs/readme.md"
// const pathext = path.extname(pathurl);
// console.log(pathext);

//==================================================

// 5- function getPathInfo(pathfile){
//     const parsedpath =  path.parse(pathfile);

//     return {
//         Name: parsedpath.name,
//         Ext : parsedpath.ext,
//     }
// }

// console.log(getPathInfo("/home/app/main.js"));

//==================================================

//6- const pathurl = "/home/user/file.txt";

// function getPathabsolute(pathfile){
//     return path.isAbsolute(pathfile);
// }

// console.log(getPathabsolute(pathurl));

//==================================================

// 7-function joinPaths(...paths){
//     return path.join(...paths);
// }

// console.log(joinPaths("src", "components", "App.js"));

//==================================================

// 8- function resolvepath(path1){
//     return path.resolve(path1);
// }

// console.log(resolvepath("./index.js"));

//==================================================

// 9- function joinpaths(...paths){
//     return path.join(...paths);
// }

//  console.log(joinpaths("/folder1", "folder2/file.txt"));

//==================================================

// 10- const fs = require('fs');

// const pathfile = "C:/Users/marwa/OneDrive/Desktop/Route_Assignments/Task_2/test.txt";

// function deleteFileAsyncronous(filePath) {
//     fs.unlink(filePath, (err) => {
//         if (err) {
//             console.error("Error deleting file:", err);
//             return;
//         }

//         console.log(`The ${path.basename(filePath)} is deleted.`);
//     });
// }

// deleteFileAsyncronous(pathfile);

//==================================================

//11- const fs = require('fs');

// function createfoldersync(folderPath) {
//      fs.mkdirSync(folderPath, { recursive: true});
//     console.log(`Success`);
// }

// newfolder = "C:/Users/marwa/OneDrive/Desktop/Route_Assignments/Task_2/newfolder";

// createfoldersync(newfolder);

//==================================================

// 12 - const EventEmitter = require('events');

// const emitter = new EventEmitter();

// emitter.on('start', () =>{
//     console.log('Welcome event triggered!');
// });

// emitter.emit('start');

//===============================================

// 13- const EventEmitter = require('events');

// const emitter = new EventEmitter();

// emitter.on('login', (username) => {
//     console.log(`User logged in: ${username}`);
// })

// emitter.emit('login', 'marwan');

//================================================

// 14 - const fs = require('fs');

// const fileurl = "./Task_2/notes.txt"

// function readfilesync(filePath) {
//    console.log(fs.readFileSync(filePath,
//     'utf-8'  )) ;
// }

// readfilesync(fileurl);

//==============================================

// 15 -  const fs = require('fs');

//  const fileurl = "./Task_2/notes.txt"

// fs.writeFile(fileurl,"Async Save" ,(err) => {
//     if(err){
//       console.error("Error writing file:", err);
//         return;
//     }

//     console.log("File written successfully!");
// });

//==================================================

// 16 - const fs = require('fs');

// const fileurl = "./Task_2/notes.txt"

// console.log(fs.existsSync(fileurl));

//==================================================

// 17 -  const os = require('os');

// function getOSplatform(){
//        return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }

// console.log(getOSplatform());

//=========================================

// 18 - const fs = require('fs');

// function readFileStream(filePath) {

//     const readstream = fs.createReadStream(filePath);

//     readstream.on('data', (chunk) => {
//         console.log(chunk);
//     });

//     readstream.on('end', () => {
//         console.log("The end of the read stream")
//     });
// }

// readFileStream("./Task_2/notes.txt");

//====================================================

// 19 - const fs = require('fs');

// function CopyContentUsingStream(sourceUrl, destUrl) {
//     const readstream = fs.createReadStream(sourceUrl);
//     const writestream = fs.createWriteStream(destUrl);

//     readstream.on('data', (chunk) => {
//         writestream.write(chunk);
//     });

//     readstream.on('end', () => {
//         writestream.end();
//         console.log("File copied using streams");
//     });
// }

// CopyContentUsingStream("./Task_2/source.txt", "./Task_2/dest.txt");

//===========================================================

const fs = require("fs");
const zlib = require("zlib");

function CopyContentUsingStream(sourceUrl, destUrl) {
  const readstream = fs.createReadStream(sourceUrl);
  const zlibstream = zlib.createGzip();
  const writestream = fs.createWriteStream(destUrl);

  readstream.pipe(zlibstream).pipe(writestream);

  writestream.on("finish", () => {
    console.log("File compressed successfully!");
  });
}

CopyContentUsingStream("./Task_2/source.txt", "./Task_2/dest.txt.gz");
