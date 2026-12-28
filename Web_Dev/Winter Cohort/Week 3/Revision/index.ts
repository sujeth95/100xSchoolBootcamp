import express, { type Response, type Request, type NextFunction } from "express";
import type { RequestHandler } from "express-serve-static-core";
const app = express();

let requestCount = 0;

function requestLogger(req: Request, res: Response, next: NextFunction): void {
    requestCount += 1;

    console.log(`Request #${requestCount}: ${req.method} ${req.path}`);
    next();
}

// ALSO A WAY TO WRITE FUNCTION IN TYPESCRIPT
// const requestLogger: RequestHandler = (req, res, next) => {
//     requestCount += 1;
//     console.log(`Request #${requestCount}: ${req.method} ${req.path}`)
//     next();
// }

app.use(requestLogger);

app.get("/", (req, res) => {
    res.send("Welcome");
});

app.get("/about", (req, res) => {
    res.send("About this app");
});

const PORT = process.env.Port;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});