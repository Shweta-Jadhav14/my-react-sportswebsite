import logo from './logo.svg';
import './App.css';
// import Layout from './Layout';
// import Layout2 from './TestAssignment/Layout2';
// import Layout3 from './Assignment2/Layout3';
// import { Navbar } from './Component/Navbar';
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
// import  {About} from './Component/About';
// import { Contact } from './Component/Contact';
// import Cards from './components/Card/Cards';
// import Hero from './HeroSection/Hero';
// import Home from './Sports-App/Home';
import Home from "./NewSport/Home"; 
import AboutUs from "./NewSport/AboutUs"; 
function App() {
  return (
    <>
    {/* (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  ); */}

      {/* <Layout /> */}
      {/* <Cards/> */}
      {/* <Hero /> */}
      {/* <Layout3/> */}
      {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navbar/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/Contact' element={<Contact/>}/>
        </Routes>
      </BrowserRouter>
      <Layout2 /> */}
      {/* <About/> */}
       <Router>
      <div className="app-container">
        <nav className="navbar">
          <h1 className="logo">SportsWorld</h1>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/aboutus">About Us</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<AboutUs />} />
        </Routes>
      </div>
    </Router>
      
    </>
  );
}

export default App;
