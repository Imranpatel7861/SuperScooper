import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Feedback from "./pages/Feedback"
import Navbar from "./components/Navbar"
import About from "./pages/About"
 import Contact from "./pages/Contact"
import Hero from "./components/Hero"
function App() {
  return (
    <Router>
      <Routes>
        {/* Routes with common layout */}
        <Route >
          
          <Route path="/" element={<Hero />} />
           <Route path="/about" element={<About />} />
        <Route path="/navbar" element={<Navbar/>}/>
            <Route path="/feedback" element={<Feedback />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
