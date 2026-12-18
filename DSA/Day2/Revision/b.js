// Q1: read contents of inputFile
// write contents of a converted to uppercase to outputfile
// let the calling function know hwne its done using a callback
// use error first arguments
const fs = require('fs');

function readFromAWriteToB(inputFile, outputFile, cb) {
    fs.readFile(inputFile, "utf-8", (err, contents) => {
        if (err) {
            cb(err)
        }
        fs.writeFile(outputFile, contents.toUpperCase(), (err) => {
            if (err) {
                cb(err)
            } else {
                cb(null)
            }
        })
    })
}

readFromAWriteToB("a.txt", "b.txt", (err, data) => {
    if (err) {
        console.log(err)
    } else {
        console.log("done!!!");
    }
})
