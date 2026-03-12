import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ARProvider } from "./context/AR.context";
import Home from "./pages/Home";
import ARPage from "./pages/ARPage";
import Landing from "./pages/Landing";

function App() {
  return (
    <ARProvider>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/ar" element={<ARPage />} />
        <Route path="/" element={<Landing />} />
      </Routes>
    </ARProvider>
  );
}

export default App;
