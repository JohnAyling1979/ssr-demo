export default function AppShell({ Page }) {
    return (
        <div>
            <nav>
                <a href="/">Home</a> |{" "}
                <a href="/about">About</a>
            </nav>
            <main>
                <Page />
            </main>
        </div>
    );
}
