import express from "express";
import { renderToString } from "react-dom/server";
import App from "./App.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static(__dirname));

app.get("/", (req, res) => {
    const html = renderToString(<App />);

    res.send(`
        <!doctype html>
        <html>
        <head>
            <title>SSR + Hydration (automatic)</title>

            <script type="importmap">
            {
                "imports": {
                    "react": "https://esm.sh/react@19.2.3",
                    "react-dom/client": "https://esm.sh/react-dom@19.2.3/client",
                    "react-dom/server": "https://esm.sh/react-dom@19.2.3/server",
                    "react/jsx-runtime": "https://esm.sh/react@19.2.3/jsx-runtime"
                }
            }
            </script>

        </head>
        <body>
            <div id="root">${html}</div>
            <script type="module" src="/client.js"></script>
        </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log("SSR server running at http://localhost:3000");
});
