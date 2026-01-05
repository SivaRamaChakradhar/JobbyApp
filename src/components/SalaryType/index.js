import './index.css'

const SalaryType = props => {
  const {salaryType, selectedSalary, onChangeSalary} = props
  const {label, salaryRangeId} = salaryType

  const updateSalary = () => {
    onChangeSalary(salaryRangeId)
  }

  return (
    <li className="salary-list-item">
      <input
        id={salaryRangeId}
        type="radio"
        className="circle"
        name="salaryRange"
        value={salaryRangeId}
        checked={selectedSalary === salaryRangeId}
        onChange={updateSalary}
      />
      <label htmlFor={salaryRangeId}>{label}</label>
    </li>
  )
}

export default SalaryType
