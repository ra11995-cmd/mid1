import {Routes, Route} from "react-router-dom"
import ProductPage from "./pages/ProductPage/ProductPage"
import ProductDetailsPage from "./pages/ProductDetailsPage/ProductDetailsPage"
import "./App.css"

function App() {
  return (

      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
      </Routes>
  
  );
}

export default App;
