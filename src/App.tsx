import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Details from "./pages/Details.tsx";

const App = () => {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details/:city" element={<Details />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
