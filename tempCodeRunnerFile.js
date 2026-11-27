const fs = require('fs');

function CopyContentUsingStream(sourceUrl, destUrl){
    const readstream = fs.createReadStream(sourceUrl);
    const writestream = fs.createWriteStream(destUrl);
    readstream.on('data', (chunk) => {
        writestream.on('data' ,(chunk) => {
            console.log("Data written in the file")
        })
    });

    readstream.on('end', () => {
        console.log("File copied using streams")
    });
}

CopyContentUsingStream("./Task_2/source.txt" , "./Task_2/dest.txt");
