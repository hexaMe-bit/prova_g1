import {Link} from 'react-router-dom'

function NavBar() {
      return (
            <nav>
                  <li>
                        <Link to="/home">Home</Link> 
                  </li>
                  <li>
                        <Link to="/favoritas">Favoritos</Link>
                  </li>
            </nav>
      )
}
export default NavBar;