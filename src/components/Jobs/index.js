import {Component} from 'react'
import Cookies from 'js-cookie'
import {FiSearch} from 'react-icons/fi'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import JobCard from '../JobCard'
import Profile from '../Profile'
import FilterGroups from '../FilterGroups'
import './index.css'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    apiStatus: apiConstants.initial,
    searchInput: '',
    jobsData: [],
    salaryRange: '',
    empTypeList: [],
  }

  componentDidMount() {
    this.getJobsData()
  }

  getJobsData = async () => {
    const {searchInput, salaryRange, empTypeList} = this.state
    this.setState({apiStatus: apiConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/?search=${searchInput}&minimum_package=${salaryRange}&employment_type=${empTypeList}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      const formattedData = data.jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employementType: each.employment_type,
        jobDescription: each.job_description,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        rating: each.rating,
        title: each.title,
        id: each.id,
      }))

      this.setState({jobsData: formattedData, apiStatus: apiConstants.success})
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {jobsData} = this.state
    const isShowEmptyView = jobsData.length === 0
    return (
      <>
        {isShowEmptyView ? (
          <div className="no-jobs-container">
            <img
              alt="no jobs"
              className="no-jobs-image"
              src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            />
            <h1 className="no-jobs-heading">No Jobs Found</h1>
            <p className="no-jobs-description">
              We could not find any jobs. Try other filters
            </p>
          </div>
        ) : (
          <ul className="jobs-render-list-container">
            {jobsData.map(each => (
              <JobCard jobCardDetails={each} key={each.id} />
            ))}
          </ul>
        )}
      </>
    )
  }

  renderLoaderView = () => (
    <div className="loader-container">
      <Loader type="ThreeDots" height={60} width={60} color="#4f46e5" />
    </div>
  )

  renderFailureView = () => (
    <div className="failureView-container">
      <img
        alt="failure view"
        className="failureView-image"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        className="profile-retry-button"
        onClick={this.getJobsData}
        type="button"
      >
        Retry
      </button>
    </div>
  )

  renderApiConstants = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstants.success:
        return this.renderSuccessView()
      case apiConstants.failure:
        return this.renderFailureView()
      case apiConstants.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickToSearch = () => {
    this.getJobsData()
  }

  onKeyDownToSearch = event => {
    if (event.key === 'Enter') {
      this.getJobsData()
    }
  }

  onClickToSelectSalary = id => {
    this.setState({salaryRange: id}, this.getJobsData)
  }

  onClickToSelectEmpType = id => {
    const {empTypeList} = this.state
    if (empTypeList.includes(id) === false) {
      this.setState(
        prevState => ({empTypeList: [...prevState.empTypeList, id]}),
        this.getJobsData,
      )
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />
        <div className="jobs-main-container">
          <div>
            <div className="search-input-container-mobile-view">
              <input
                type="search"
                placeholder="Search"
                className="search-input-field"
                onChange={this.onChangeSearchInput}
                onKeyDown={this.onKeyDownToSearch}
                value={searchInput}
              />
              <button
                type="button"
                className="search-button"
                onClick={this.onClickToSearch}
                data-testid="searchButton"
              >
                <FiSearch className="search-icon" />
              </button>
            </div>
            <Profile />
            <FilterGroups
              onClickToSelectSalary={this.onClickToSelectSalary}
              onClickToSelectEmpType={this.onClickToSelectEmpType}
            />
          </div>
          <div className="search-input-and-job-card-container">
            <div className="search-input-container">
              <input
                type="search"
                placeholder="Search"
                className="search-input-field"
                onChange={this.onChangeSearchInput}
                onKeyDown={this.onKeyDownToSearch}
                value={searchInput}
              />
              <button
                type="button"
                className="search-button"
                onClick={this.onClickToSearch}
                data-testid="searchButton"
              >
                <FiSearch className="search-icon" />
              </button>
            </div>
            {this.renderApiConstants()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
