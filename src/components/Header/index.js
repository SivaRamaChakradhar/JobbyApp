import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiFillHome} from 'react-icons/ai'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <nav className="navbar">
      {/* Mobile View */}
      <div className="mobile-view-header">
        <Link to="/">
          <img
            className="logo"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          />
        </Link>

        <div className="icons">
          <Link to="/">
            <AiFillHome size={30} color="#ffffff" />
          </Link>
          <Link to="/jobs">
            <BsBriefcaseFill size={30} color="#ffffff" />
          </Link>
          <button
            type="button"
            className="mobile-logout"
            onClick={onClickLogout}
          >
            <FiLogOut size={30} color="#ffffff" />
          </button>
        </div>
      </div>

      {/* Desktop View */}
      <div className="desktop-view-header">
        <Link to="/">
          <img
            className="logo"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          />
        </Link>

        <ul className="nav-menu">
          <li>
            <Link className="link" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="link" to="/jobs">
              Jobs
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="desktop-logout"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
