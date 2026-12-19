const fs = require('fs/promises');
// Write logic to read a file ("a.txt"), and then write its contents in uppercase to b.txt
fs.readFile("a.txt", "utf-8")
    .then((contents) => { fs.writeFile("b.txt", contents.toUpperCase())
        .then(console.log("Done!!"))
     })
    .catch((err) => console.error(err.message))