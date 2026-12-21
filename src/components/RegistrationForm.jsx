import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getEventRegistrationCount,
  isDuplicateRegistration,
  saveRegistration,
} from '../services/storage';

function RegistrationForm({ event }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    rollNumber: '',
    department: '',
    yearOfStudy: '1st Year',
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const trimmedName = formData.studentName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedRollNumber = formData.rollNumber.trim();
    const trimmedDepartment = formData.department.trim();

    if (!trimmedName) {
      nextErrors.studentName = 'Student name is required.';
    }
    if (!trimmedEmail) {
      nextErrors.email = 'Student email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!trimmedRollNumber) {
      nextErrors.rollNumber = 'Roll number is required.';
    } else if (!/^[A-Za-z0-9-]{5,30}$/.test(trimmedRollNumber)) {
      nextErrors.rollNumber = 'Roll number must contain 5-30 letters, numbers, or hyphens.';
    }
    if (!trimmedDepartment) {
      nextErrors.department = 'Department is required.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('Please correct the highlighted fields.');
      setStatusType('error');
      return;
    }

    if (!event) {
      setStatusMessage('No event was selected for registration.');
      setStatusType('error');
      return;
    }

    const registrationCount = getEventRegistrationCount(event.id);
    if (registrationCount >= event.capacity) {
      setStatusMessage('This event has reached its registration capacity.');
      setStatusType('error');
      return;
    }

    if (
      isDuplicateRegistration(event.id, trimmedEmail, trimmedRollNumber)
    ) {
      setStatusMessage(
        'This email or roll number is already registered for the selected event.'
      );
      setStatusType('error');
      return;
    }

    const result = saveRegistration({
      eventId: event.id,
      studentName: trimmedName,
      email: trimmedEmail,
      rollNumber: trimmedRollNumber,
      department: trimmedDepartment,
      yearOfStudy: formData.yearOfStudy,
    });

    if (!result.success) {
      setStatusMessage(result.message);
      setStatusType('error');
      return;
    }

    setStatusMessage(
      `Registration confirmed. Registration ID: ${result.registration.id}`
    );
    setStatusType('success');
    navigate('/my-registrations');
  };

  return (
    <form className="basic-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          type="text"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          placeholder="Enter full name"
        />
        {errors.studentName && <span className="field-error">{errors.studentName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Student Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="student@college.edu"
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number</label>
        <input
          id="rollNumber"
          type="text"
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleChange}
          placeholder="e.g., CS2024001"
        />
        {errors.rollNumber && <span className="field-error">{errors.rollNumber}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          id="department"
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
          placeholder="e.g., Computer Science"
        />
        {errors.department && <span className="field-error">{errors.department}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="yearOfStudy">Year of Study</label>
        <select
          id="yearOfStudy"
          name="yearOfStudy"
          value={formData.yearOfStudy}
          onChange={handleChange}
        >
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>
      </div>

      <button type="submit" className="btn-primary">
        Submit Registration
      </button>

      {statusMessage && (
        <p
          className={
            statusType === 'success'
              ? 'confirmation-notice'
              : 'placeholder-notice'
          }
        >
          {statusMessage}
        </p>
      )}
    </form>
  );
}

export default RegistrationForm;
