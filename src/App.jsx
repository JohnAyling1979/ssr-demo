export default function App() {
    console.log("App component rendered");
    return (
        <div>
            <h1>Hello from SSR</h1>
            <button onClick={() => alert("Hydrated!")}>
                Click me
            </button>
        </div>
    );
}
