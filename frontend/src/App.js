import "./App.css";
import Dashboard from "./components/Dashboard";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App">
      <Dashboard />
      <Toaster />
    </div>
  );
}

export default App;
