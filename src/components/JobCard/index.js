import './index.css'
import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill} from 'react-icons/bs'

const JobCard = props => {
  const {jobCardDetails} = props

  return (
    <li className="job-card-container">
      <Link className="link-item" to={`/jobs/${jobCardDetails.id}`}>
        <div className="job-card-mobile-view">
          <div className="logo-and-title-container">
            <img
              className="company-logo"
              alt="company logo"
              src={jobCardDetails.companyLogoUrl}
            />
            <div className="title-and-rating-container">
              <h1 className="title">{jobCardDetails.title}</h1>
              <div className="rating-icon-and-rating-container">
                <FaStar className="rating-star-icon" />

                <p className="rating">{jobCardDetails.rating}</p>
              </div>
            </div>
          </div>
          <div className="location-emp-type-and-package-container">
            <div className="location-container">
              <MdLocationOn className="location-icon" />
              <p className="location-text">{jobCardDetails.location}</p>
            </div>
            <div className="location-container">
              <BsFillBriefcaseFill className="location-icon" />
              <p className="location-text">{jobCardDetails.employementType}</p>
            </div>
            <div className="location-container">
              <p className="location-text">{jobCardDetails.packagePerAnnum}</p>
            </div>
          </div>
          <hr />
          <h1 className="description-title">Description</h1>
          <p className="description-text">{jobCardDetails.jobDescription}</p>
        </div>
      </Link>
      <Link className="link-item" to={`/jobs/${jobCardDetails.id}`}>
        <div className="job-card-desktop-view">
          <div className="logo-and-title-container">
            <img className="company-logo" src={jobCardDetails.companyLogoUrl} />
            <div className="title-and-rating-container">
              <h1 className="title">{jobCardDetails.title}</h1>
              <div className="rating-icon-and-rating-container">
                <FaStar className="rating-star-icon" />

                <p className="rating">{jobCardDetails.rating}</p>
              </div>
            </div>
          </div>
          <div className="location-emp-type-and-package-container">
            <div className="location-container">
              <MdLocationOn className="location-icon" />
              <p className="location-text">{jobCardDetails.location}</p>
            </div>
            <div className="location-container">
              <BsFillBriefcaseFill className="location-icon" />
              <p className="location-text">{jobCardDetails.employementType}</p>
            </div>
            <div className="location-container">
              <p className="location-text">{jobCardDetails.packagePerAnnum}</p>
            </div>
          </div>
          <hr />
          <h1 className="description-title">Description</h1>
          <p className="description-text">{jobCardDetails.jobDescription}</p>
        </div>
      </Link>
    </li>
  )
}

export default JobCard
