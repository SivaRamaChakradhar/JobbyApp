import {FaStar} from 'react-icons/fa'
import {FaLocationDot} from 'react-icons/fa6'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import './index.css'

const JobCard = props => {
  const {jobDetails} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails

  return (
    <Link to={`/jobs/${id}`} className="job-link">
      <li className="jobCard">
        <div className="logo-title">
          <img
            alt="company logo"
            className="companyLogoImg"
            src={companyLogoUrl}
          />

          <div className="title-rating">
            <h1 className="title">{title}</h1>

            <p className="rating">
              <FaStar size={20} color="#fbbf24" /> {rating}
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

        <h1 className="des-head">Description</h1>
        <p className="job-description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
