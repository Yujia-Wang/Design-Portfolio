import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import VStyle from "./pages/vstyle";
import FoodEx from "./pages/foodex";

function App() {
  return (
    <BrowserRouter basename="/Design-Portfolio">
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/pages/vstyle" element={<VStyle />} />
        <Route path="/pages/foodex" element={<FoodEx />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;