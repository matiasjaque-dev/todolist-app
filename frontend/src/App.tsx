import { Routes, Route } from "react-router-dom";
import Tasks from "./Pages/Tasks";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Todo List App
        </h1>
        <Routes>
          <Route path="/" element={<Tasks />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
