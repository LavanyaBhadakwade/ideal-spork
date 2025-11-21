import "./css/App.css";
import "./firebase";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import NavBar from "./components/NavBar";
import { MovieProvider } from "./contexts/MovieContext";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";  
import Signup from "./pages/signup";




function App() {
  return (
    <MovieProvider>
      <NavBar/>
    <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
      </MovieProvider>
  );
}

export default App;