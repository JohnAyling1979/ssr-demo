import express from "express";
import { renderToString } from "react-dom/server";
import App from "./App.js";

const app = express();

app.get("/", (req, res) => {
    const html = renderToString(<App />);

    res.send(`
        <!doctype html>
        <html>
        <head>
            <title>SSR JSX Demo</title>
        </head>
        <body>
            <div id="root">${html}</div>
        </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log("SSR server running at http://localhost:3000");
});
