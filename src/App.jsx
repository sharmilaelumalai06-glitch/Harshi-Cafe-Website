import {BrowserRouter,Routes,Route, Link} from "react-router-dom"
// import {Link0} from "react-router-dom"
import './App.css'
import Home from "./Components.jsx/Home"
import About from "./Components.jsx/About"
import Contact from "./Components.jsx/Contact"
import Menu from "./Components.jsx/Menu"
import Feedback from "./Components.jsx/Feedback"
import Gallery from "./Components.jsx/Gallery"
import Testimonials from "./Components.jsx/Testimonials"
import { GiCoffeeCup } from "react-icons/gi";
function App() {
 
  return (
    <>
    <div>
    <BrowserRouter>
    
     <div>
     <nav>
       
      <div className="Mani">
       <h2 className="subu"><GiCoffeeCup />HARSHI CAFE</h2>
      <Link to="/" className="Mani">HOME</Link>
      <Link to='/about' className="Mani">ABOUT</Link>
      <Link to='/menu' className="Mani">MENU</Link>
      <Link to='/gallery' className="Mani">GALLERY</Link>
      <Link to='/testimonials' className="Mani">TESTIMONIALS</Link> 
      <Link to='/feedback' className="Mani">FEEDBACK</Link>
      <Link to='/contact' className="Mani">CONTACT</Link> 
      </div>
      </nav>
      </div>
      
      <Routes>

      <Route path="/" element={<Home/> } ></Route>
      <Route path="/about" element={<About/> } ></Route>
      <Route path="/menu" element={<Menu/> } ></Route>
      <Route path="/feedback" element={<Feedback/> } ></Route>
      <Route path="/gallery" element={<Gallery/> } ></Route>
      <Route path="/contact" element={<Contact/> } ></Route>
      <Route path="/testimonials" element={<Testimonials/> } ></Route>
    
      </Routes>
      </BrowserRouter>
     </div>
    </>
  )
}

export default App
