import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navigation from "./Components/Navigation";
import HomePage from "./Pages/HomePage";
import MoviesPage from "./Pages/MoviesPage";

function App() {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='movies' element={<MoviesPage />} />
      </Routes>
    </div>
  );
}

export default App;
