import { BrowserRouter as Router, Routes, Route } from "react-router";
import { UserContextProvider } from "./context/UserContext";
import Menu from "./components/Menu";
import Home from "./Views/Home.jsx";
import Profile from "./Views/Profile.jsx";
import "./App.css";

const App = () => {
  return (
    <UserContextProvider>
      <Router>
        <div className="app-layout">
          <Menu />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserContextProvider>
  );
};

export default App;
