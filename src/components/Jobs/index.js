import {Component} from 'react'
import {BsSearch} from 'react-icons/bs'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import EmploymentType from '../EmploymentType'
import SalaryType from '../SalaryType'
import JobCard from '../JobCard'

import Header from '../Header'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

class Jobs extends Component {
  state = {
    profile: {
      name: '',
      profileImageUrl: '',
      shortBio: '',
    },
    jobs: [],
    employmentTypes: [],
    minimumPackage: '',
    search: '',
    profileStatus: apiStatusConstants.INITIAL,
    jobsStatus: apiStatusConstants.INITIAL,
  }

  componentDidMount() {
    this.getProfile()
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({jobsStatus: apiStatusConstants.IN_PROGRESS})

    try {
      const {employmentTypes, minimumPackage, search} = this.state
      const jwtToken = Cookies.get('jwt_token')

      const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes.join(
        ',',
      )}&minimum_package=${minimumPackage}&search=${search}`

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      const response = await fetch(apiUrl, options)

      if (!response.ok) {
        this.setState({jobsStatus: apiStatusConstants.FAILURE})
        return
      }

      const fetchedData = await response.json()

      const updatedData = fetchedData.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
        employmentType: eachJob.employment_type,
      }))

      this.setState({
        jobs: updatedData,
        jobsStatus: apiStatusConstants.SUCCESS,
      })
    } catch (error) {
      this.setState({jobsStatus: apiStatusConstants.FAILURE})
    }
  }

  getProfile = async () => {
    this.setState({profileStatus: apiStatusConstants.IN_PROGRESS})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const updatedData = {
        name: fetchedData.profile_details.name,
        profileImageUrl: fetchedData.profile_details.profile_image_url,
        shortBio: fetchedData.profile_details.short_bio,
      }
      this.setState({
        profile: updatedData,
        profileStatus: apiStatusConstants.SUCCESS,
      })
    } else {
      this.setState({
        profileStatus: apiStatusConstants.FAILURE,
      })
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobs = () => {
    const {jobs, jobsStatus} = this.state

    switch (jobsStatus) {
      case apiStatusConstants.SUCCESS:
        if (jobs.length === 0) {
          return (
            <div className="nojobs">
              <img
                className="failureImg"
                alt="no jobs"
                src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
              />
              <h1 className="failure-heading">No Jobs Found</h1>
              <p className="failure-description">
                We could not find any jobs. Try other filters
              </p>
            </div>
          )
        }
        return (
          <ul className="jobs-container">
            {jobs.map(eachJob => (
              <JobCard key={eachJob.id} jobDetails={eachJob} />
            ))}
          </ul>
        )

      case apiStatusConstants.FAILURE:
        return this.renderFailureView()

      case apiStatusConstants.IN_PROGRESS:
        return this.renderLoader()

      default:
        return null
    }
  }

  renderFailureView = () => (
    <div className="failureView">
      <img
        className="failureImg"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" onClick={this.getJobs}>
        Retry
      </button>
    </div>
  )

  renderProfileFailure = () => (
    <div className="failureView">
      <button type="button" onClick={this.getProfile}>
        Retry
      </button>
    </div>
  )

  renderProfile = () => {
    const {profile, profileStatus} = this.state

    switch (profileStatus) {
      case apiStatusConstants.SUCCESS:
        return (
          <div className="profile-bg">
            <img
              className="profile-img"
              alt="profile"
              src={profile.profileImageUrl}
            />
            <h1 className="profile-name">{profile.name}</h1>
            <p className="short-bio">{profile.shortBio}</p>
          </div>
        )

      case apiStatusConstants.FAILURE:
        return this.renderProfileFailure()

      case apiStatusConstants.IN_PROGRESS:
        return this.renderLoader()

      default:
        return null
    }
  }

  updateSearch = event => {
    this.setState({
      search: event.target.value,
    })
  }

  changeSalary = id => {
    this.setState(
      {
        minimumPackage: id,
      },
      this.getJobs,
    )
  }

  updateEmploymentType = id => {
    this.setState(prevState => {
      const {employmentTypes} = prevState

      if (employmentTypes.includes(id)) {
        return {
          employmentTypes: employmentTypes.filter(each => each !== id),
        }
      }

      return {
        employmentTypes: [...employmentTypes, id],
      }
    }, this.getJobs)
  }

  getSearchedJobs = () => {
    this.getJobs()
  }

  render() {
    const {minimumPackage, search} = this.state
    return (
      <>
        <Header />
        <div className="job-bg-container">
          <div className="search-container">
            <div className="jobs-input">
              <input
                placeholder="Search"
                className="jobs-search"
                type="search"
                value={search}
                onChange={this.updateSearch}
              />
              <button
                onClick={this.getSearchedJobs}
                className="jobbtn"
                type="button"
                data-testid="searchButton"
              >
                <BsSearch color="#ffffff" size={20} />
              </button>
            </div>
          </div>
          <div className="left-section">
            {this.renderProfile()}

            <hr />

            <h1 className="emp-heading">Type of Employment</h1>
            <ul className="employment-list">
              {employmentTypesList.map(eachEmploy => (
                <EmploymentType
                  key={eachEmploy.employmentTypeId}
                  employeType={eachEmploy}
                  onChangeEmploymentType={this.updateEmploymentType}
                />
              ))}
            </ul>

            <hr />

            <h1 className="emp-heading">Salary Range</h1>
            <ul className="employment-list">
              {salaryRangesList.map(eachSalary => (
                <SalaryType
                  key={eachSalary.salaryRangeId}
                  salaryType={eachSalary}
                  selectedSalary={minimumPackage}
                  onChangeSalary={this.changeSalary}
                />
              ))}
            </ul>
          </div>
          <div className="right-section">{this.renderJobs()}</div>
        </div>
      </>
    )
  }
}

export default Jobs
