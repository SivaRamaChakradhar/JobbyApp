import './index.css'

const EmploymentType = props => {
  const {employeType, onChangeEmploymentType} = props
  const {employmentTypeId, label} = employeType

  const updateType = () => {
    onChangeEmploymentType(employmentTypeId)
  }

  return (
    <li className="employ-list-item">
      <input
        id={employmentTypeId}
        type="checkbox"
        value={employmentTypeId}
        onChange={updateType}
        className="square"
      />
      <label htmlFor={employmentTypeId}>{label}</label>
    </li>
  )
}

export default EmploymentType
