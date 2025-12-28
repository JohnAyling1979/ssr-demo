import express from "express";
import { renderToString } from "react-dom/server";
import AppShell from "./AppShell.js";
import { routes } from "./pageMap.js";

const app = express();
app.use(express.static("dist"));

app.get(/.*/, (req, res) => {
    const Page = routes[req.path];

    if (!Page) {
        res.status(404).send("Not found");
        return;
    }

    const html = renderToString(
        <AppShell Page={Page} />
    );

    res.send(`
        <!doctype html>
        <html>
        <head>
            <title>SSR multi-page</title>

            <script type="importmap">
            {
                "imports": {
                    "react": "https://esm.sh/react@19.2.3",
                    "react-dom/client": "https://esm.sh/react-dom@19.2.3/client",
                    "react/jsx-runtime": "https://esm.sh/react@19.2.3/jsx-runtime"
                }
            }
            </script>

        </head>
        <body>
            <div id="root">${html}</div>

            <script type="module">
            window.__PAGE__ = "${req.path}";
            </script>

            <script type="module" src="/client.js"></script>
        </body>
        </html>
    `);
});

app.listen(3000);
