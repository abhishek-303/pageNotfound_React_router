import { Link, Route, Routes,Navigate } from "react-router";
import Home from "./Home";
import About from "./About";
import Login from "./Login";
import Navbar from "./Navbar";
import NotFound from "./PageNotFound";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
         <Route path="/*" element={<NotFound />} /> 
        {/* <Route path="/*" element={<Navigate to ='/login'/>}/> */}
      </Routes>
    </div>
  );
}
export default App;
