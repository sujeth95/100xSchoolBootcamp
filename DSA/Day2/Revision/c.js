// Q3. Give a input file (a.txt) which has a bunch of paths and contents of files.
// write a function createCode(filePath) that reads the file and
// creates new files/folders and puts the respective contents in them
//  based on the input file
// Once all the file is written to, the callback should be called.

// Sample a.txt -
// [{
//      path: "./code/package.json",
//      contents: "{name: "code-project"}"
// }, {
//      path: "./code/index.js",
//      contents: "console.log("hii there")
// }]

const fs = require('fs');

function createCode(filePath, cb) {
    fs.readFile(filePath, "utf-8", (err, data) => {
        if (err) {
            cb(err);
        } else {
            const parsedData = JSON.parse(data);
            let arrayLength = parsedData.length;
            let counter = 0;

            parsedData.forEach(({ path, contents }) => {
                fs.writeFile(path, contents, () => {
                    counter++;
                    if (counter == arrayLength) {
                        cb();
                    }
                });
            })
        }
    })
}

createCode("a.txt", (err, data) => {
    console.log("all data has been written.")
})