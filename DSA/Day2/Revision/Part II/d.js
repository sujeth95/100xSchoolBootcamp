// const fs = require('fs/promises');
// // Write logic to read a file ("a.txt"), and then write its contents in uppercase to b.txt
// fs.readFile("a.txt", "utf-8")
//     .then((contents) => {
//         return fs.writeFile("b.txt", contents.toUpperCase())
//     })
//     .then(() => console.log("Done!!"))
//     .then(() => fs.readFile("c.txt", "utf-8"))
//     .then((data) => console.log(data))
//     .catch((err) => console.error(err.message))

// ----WRITING PROMISES-----
// const fs = require('fs');

// function readFilePromisified(inputPath, encoding) {
//     return new Promise((res, rej) => {
//         fs.readFile(inputPath, encoding, (err, data) => {
//             if (err) {
//                 rej(err);
//             } else {
//                 res(data);
//             }
//         })
//     })
// }

// readFilePromisified("ab.txt", "utf-8")
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((err) => {
//         console.error(err);
//     })


// ---WRITING SETTIMOUT PROMISIFIED--------
function setTimeoutPromisified(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve();
        }, ms)
    })
}

setTimeoutPromisified(3000)
    .then((data) => {
        console.log("hii there!!");
    })
    .catch((err) => {
        console.error(err);
    })