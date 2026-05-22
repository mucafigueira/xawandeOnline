

import AllProducts from "./components/AllProducts"
import DetailsProducts from "./pages/DetailsProducts"
import Home from "./pages/Home"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detailsProducts/:id" element={<DetailsProducts />} />
          <Route path="/allProducts" element={<AllProducts />} />
        </Routes>
      </Router>
    </>

  )
}

export default App
