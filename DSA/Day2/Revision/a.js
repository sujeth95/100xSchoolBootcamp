// Q2: Read the contents of a file, then wait for n seconds,
// then write the contents back to the same file after converting to upper case
// then wait for m seconds and then finish the async function
const fs = require('fs');

function readTimer(n, m, path, cb) {
    fs.readFile("a.txt", "utf-8", (err, contents) => {
        setTimeout(() => {
            if (err) {
                cb("Error while reading the file")
            } else {
                fs.writeFile(path, contents.toUpperCase(), (err) => {
                    setTimeout(() => {
                        if (err) {
                            cb("Error while writing the file.")
                        } else {
                            cb(null, "");
                        }
                    }, m)
                })
            }
        }, n)
    })
}

readTimer(1000, 2000, "c.txt", (err, data) => {
    if (err) {
        console.error(err)
    } else {
        console.log("Done with timer!!")
    }
})