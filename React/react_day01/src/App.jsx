import Counter from "./Counter";
import NameChanger from "./NameChanger";
function App() {
  const name = "John Doe";
 
  return (
    <div className="App">
      <h1>Hello, React!</h1>
      <h2>hi { name }</h2>
      <Counter />
      <NameChanger />
    </div>
  );
}

export default App;