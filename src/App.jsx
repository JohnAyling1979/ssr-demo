export default function App() {
    console.log("App component rendered");
    return (
        <div>
            <h1>Hello from SSR</h1>
            <button onClick={() => alert("Clicked!")}>
                Click me
            </button>
        </div>
    );
}
