import { Link } from "react-router";
import './header.css'
function Navbar() {
  return (
    <>
      <div className="header">
        <div>
          <Link className="Link" to='/'><h2>Logo</h2></Link>
        </div>
        <div>
          <ul>
            <li>
              <Link to="/" className='Link'>Home</Link>
            </li>
            <li>
              <Link to="/about" className='Link'>About</Link>
            </li>
            <li>
              <Link to="/login" className='Link'>Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Navbar;
