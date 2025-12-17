import {useState} from 'react'

import './index.css'

const RegistrationForm = () => {
  const [state, setState] = useState({
    firstNameInput: '',
    lastNameInput: '',
    showFirstNameError: false,
    showLastNameError: false,
    isFormSubmitted: false,
  })

  const onBlurLastName = () => {
    const isValidLastName = validateLastName(state.lastNameInput)

    setState(prevState => ({
      ...prevState,
      showLastNameError: !isValidLastName,
    }))
  }

  const onChangeLastName = event => {
    const {target} = event
    const {value} = target

    setState(prevState => ({
      ...prevState,
      lastNameInput: value,
    }))
  }

  const renderLastNameField = () => {
    const {lastNameInput, showLastNameError} = state
    const className = showLastNameError
      ? 'name-input-field error-field'
      : 'name-input-field'

    return (
      <div className="input-container">
        <label className="input-label" htmlFor="lastName">
          LAST NAME
        </label>
        <input
          type="text"
          id="lastName"
          className={className}
          value={lastNameInput}
          placeholder="Last name"
          onChange={onChangeLastName}
          onBlur={onBlurLastName}
        />
      </div>
    )
  }

  const onBlurFirstName = () => {
    const isValidFirstName = validateFirstName(state.firstNameInput)

    setState(prevState => ({
      ...prevState,
      showFirstNameError: !isValidFirstName,
    }))
  }

  const onChangeFirstName = event => {
    const {target} = event
    const {value} = target

    setState(prevState => ({
      ...prevState,
      firstNameInput: value,
    }))
  }

  const renderFirstNameField = () => {
    const {firstNameInput, showFirstNameError} = state
    const className = showFirstNameError
      ? 'name-input-field error-field'
      : 'name-input-field'

    return (
      <div className="input-container">
        <label className="input-label" htmlFor="firstName">
          FIRST NAME
        </label>
        <input
          type="text"
          id="firstName"
          className={className}
          value={firstNameInput}
          placeholder="First name"
          onChange={onChangeFirstName}
          onBlur={onBlurFirstName}
        />
      </div>
    )
  }

  const validateLastName = lastNameInput => {
    return lastNameInput !== ''
  }

  const validateFirstName = firstNameInput => {
    return firstNameInput !== ''
  }

  const onSubmitForm = event => {
    event.preventDefault()
    const isValidFirstName = validateFirstName(state.firstNameInput)
    const isValidLastName = validateLastName(state.lastNameInput)

    if (isValidFirstName && isValidLastName) {
      setState(prevState => ({
        ...prevState,
        isFormSubmitted: true,
      }))
    } else {
      setState(prevState => ({
        ...prevState,
        showFirstNameError: !isValidFirstName,
        showLastNameError: !isValidLastName,
        isFormSubmitted: false,
      }))
    }
  }

  const renderRegistrationForm = () => {
    const {showFirstNameError, showLastNameError} = state

    return (
      <form className="form-container" onSubmit={onSubmitForm}>
        {renderFirstNameField()}
        {showFirstNameError && <p className="error-message">Required</p>}
        {renderLastNameField()}
        {showLastNameError && <p className="error-message">Required</p>}
        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>
    )
  }

  const onClickSubmitAnotherResponse = () => {
    setState(prevState => ({
      ...prevState,
      isFormSubmitted: !prevState.isFormSubmitted,
      firstNameInput: '',
      lastNameInput: '',
    }))
  }

  const renderSubmissionSuccessView = () => (
    <>
      <img
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        alt="success"
        className="success-image"
      />
      <p>Submitted Successfully</p>
      <button
        type="button"
        className="submit-button"
        onClick={onClickSubmitAnotherResponse}
      >
        Submit Another Response
      </button>
    </>
  )

  return (
    <div className="registration-form-container">
      <h1 className="form-title">Registration</h1>
      <div className="view-container">
        {state.isFormSubmitted
          ? renderSubmissionSuccessView()
          : renderRegistrationForm()}
      </div>
    </div>
  )
}

export default RegistrationForm
