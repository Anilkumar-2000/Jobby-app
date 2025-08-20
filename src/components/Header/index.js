import {Link, withRouter} from 'react-router-dom'

import {IoMdHome} from 'react-icons/io'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <>
      <nav className="nav-container-mobile-view">
        <Link to="/">
          <img
            alt="website-logo"
            className="nav-logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          />
        </Link>

        <div className="nav-icons-container">
          <Link to="/">
            <button type="button" className="button">
              <IoMdHome className="home-icon" />
            </button>
          </Link>
          <Link to="/jobs">
            <button type="button" className="button">
              <BsBriefcaseFill className="case-icon" />
            </button>
          </Link>

          <button type="button" className="button" onClick={onClickLogout}>
            <FiLogOut className="logout-icon" />
          </button>
        </div>
      </nav>
      <nav className="nav-container-desktop-view">
        <Link to="/">
          <img
            alt="website-logo"
            className="nav-logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          />
        </Link>

        <div className="nav-icons-container">
          <Link to="/">
            <button type="button" className="button">
              Home
            </button>
          </Link>
          <Link to="/jobs">
            <button type="button" className="button">
              Jobs
            </button>
          </Link>
        </div>
        <button type="button" className="logout-button" onClick={onClickLogout}>
          Logout
        </button>
      </nav>
    </>
  )
}

export default withRouter(Header)
