import {Link} from 'react-router-dom'
import Header from '../Header'

import './index.css'

const Home = () => (
  <div className="home-container">
    <div className="home-page-mobile-view">
      <Header />
      <h1 className="home-heading">Find The Job Thats Fits Your Life </h1>
      <p className="home-description">
        Millions of people are searching for jobs, salary, information, company
        reviews. Find a job that fits your abilities and potential.
      </p>
      <Link to="/jobs">
        <button type="button" className="find-jobs-button">
          <span>Find Jobs</span>
        </button>
      </Link>
    </div>

    <div className="home-page-desktop-view">
      <Header />
      <h1 className="home-heading">Find The Job That Fits Your Life </h1>
      <p className="home-description">
        Millions of people are searching for jobs, salary, information, company
        reviews. Find a job that fits your abilities and potential.
      </p>
      <Link to="/jobs">
        <button type="button" className="fancy-button">
          <span>Find Jobs</span>
        </button>
      </Link>
    </div>
  </div>
)

export default Home
