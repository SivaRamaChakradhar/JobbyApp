import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaStar, FaExternalLinkAlt} from 'react-icons/fa'
import {FaLocationDot} from 'react-icons/fa6'
import {BsFillBriefcaseFill} from 'react-icons/bs'

import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    skills: [],
    similarJobs: [],
    apiStatus: apiStatusConstants.INITIAL,
  }

  componentDidMount() {
    this.fetchJobDetails()
  }

  fetchJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.IN_PROGRESS})

    const {match} = this.props
    const {id} = match.params

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(url, options)

    if (!response.ok) {
      this.setState({apiStatus: apiStatusConstants.FAILURE})
      return
    }

    const data = await response.json()

    const updatedJobDetails = {
      companyLogoUrl: data.job_details.company_logo_url,
      title: data.job_details.title,
      rating: data.job_details.rating,
      location: data.job_details.location,
      employmentType: data.job_details.employment_type,
      packagePerAnnum: data.job_details.package_per_annum,
      jobDescription: data.job_details.job_description,
      companyWebsiteUrl: data.job_details.company_website_url,
      lifeAtCompany: {
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      },
    }

    const updatedSkills = data.job_details.skills.map(each => ({
      name: each.name,
      imageUrl: each.image_url,
    }))

    const updatedSimilarJobs = data.similar_jobs.map(each => ({
      id: each.id,
      companyLogoUrl: each.company_logo_url,
      title: each.title,
      rating: each.rating,
      location: each.location,
      employmentType: each.employment_type,
      jobDescription: each.job_description,
    }))

    this.setState({
      jobDetails: updatedJobDetails,
      skills: updatedSkills,
      similarJobs: updatedSimilarJobs,
      apiStatus: apiStatusConstants.SUCCESS,
    })
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failureView">
      <img
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.fetchJobDetails}>
        Retry
      </button>
    </div>
  )

  renderJobDetailsView = () => {
    const {jobDetails, skills, similarJobs} = this.state

    const {
      companyLogoUrl,
      title,
      rating,
      location,
      employmentType,
      packagePerAnnum,
      jobDescription,
      companyWebsiteUrl,
      lifeAtCompany,
    } = jobDetails

    return (
      <>
        <div className="job-details-bg">
          <div className="logo-title">
            <img
              alt="job details company logo"
              src={companyLogoUrl}
              className="companyLogoImg"
            />

            <div className="title-rating">
              <h1 className="title">{title}</h1>
              <p className="rating">
                <FaStar /> {rating}
              </p>
            </div>
          </div>

          <div className="job-info">
            <div className="details">
              <p className="item">
                <FaLocationDot /> {location}
              </p>
              <p className="item">
                <BsFillBriefcaseFill /> {employmentType}
              </p>
            </div>

            <p>{packagePerAnnum}</p>
          </div>

          <hr />

          <div className="companyUrl">
            <h1 className="des-head">Description</h1>

            <a href={companyWebsiteUrl} target="_blank" rel="noreferrer">
              Visit <FaExternalLinkAlt />
            </a>
          </div>

          <p className="job-description">{jobDescription}</p>

          <h1 className="skills-heading">Skills</h1>

          <ul className="skills-list">
            {skills.map(each => (
              <li key={each.name} className="skill-item">
                <img src={each.imageUrl} alt={each.name} />
                <p>{each.name}</p>
              </li>
            ))}
          </ul>

          <h1 className="skills-heading">Life at Company</h1>

          <div className="life-section">
            <p>{lifeAtCompany.description}</p>

            <img
              alt="life at company"
              src={lifeAtCompany.imageUrl}
              className="life-img"
            />
          </div>
        </div>

        <h1>Similar Jobs</h1>

        <ul className="similar-jobs-list">
          {similarJobs.map(each => (
            <li key={each.id} className="similar-job-item">
              <div className="logo-title">
                <img alt="similar job company logo" src={each.companyLogoUrl} />

                <div>
                  <h1>{each.title}</h1>
                  <p>
                    <FaStar /> {each.rating}
                  </p>
                </div>
              </div>

              <h1>Description</h1>
              <p>{each.jobDescription}</p>

              <div className="details">
                <p>
                  <FaLocationDot /> {each.location}
                </p>
                <p>
                  <BsFillBriefcaseFill /> {each.employmentType}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </>
    )
  }

  render() {
    const {apiStatus} = this.state

    return (
      <>
        <Header />

        <div className="jobItembg">
          {apiStatus === apiStatusConstants.IN_PROGRESS && this.renderLoader()}
          {apiStatus === apiStatusConstants.SUCCESS &&
            this.renderJobDetailsView()}
          {apiStatus === apiStatusConstants.FAILURE && this.renderFailureView()}
        </div>
      </>
    )
  }
}

export default JobItemDetails
