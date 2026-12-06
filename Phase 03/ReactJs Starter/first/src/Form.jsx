import { useState } from "react";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  age: "",
  phone: "",
  message: "",
};

const Form = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      newErrors.name = "Name is required";
    } else if (trimmedName.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = "Enter a valid email address";
    }

    const ageNumber = Number(formData.age);
    if (!formData.age.toString().trim()) {
      newErrors.age = "Age is required";
    } else if (
      Number.isNaN(ageNumber) ||
      !Number.isInteger(ageNumber) ||
      ageNumber < 1 ||
      ageNumber > 120
    ) {
      newErrors.age = "Age must be a whole number between 1 and 120";
    }

    const trimmedPhone = formData.phone.trim();
    if (!trimmedPhone) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(trimmedPhone)) {
      newErrors.phone = "Phone must be exactly 10 digits";
    }

    if (formData.message.trim() && formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData({ ...formData });
    console.log("Form Data Submitted:", formData);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section className="example-section">
      <div className="section-header">
        <div>
          <h2>Form with Validations</h2>
          <p className="muted-text">
            Controlled form fields with per-field validation and error feedback.
          </p>
        </div>
        {submittedData && (
          <span className="status-badge badge-success">Submitted</span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="form-container" noValidate>
        <div className="form-group">
          <label htmlFor="form-name">Name</label>
          <input
            id="form-name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="form-email">Email</label>
          <input
            id="form-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="form-age">Age</label>
            <input
              id="form-age"
              type="number"
              name="age"
              min="1"
              max="120"
              placeholder="e.g. 24"
              value={formData.age}
              onChange={handleChange}
              className={errors.age ? "input-error" : ""}
            />
            {errors.age && <span className="error">{errors.age}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="form-phone">Phone</label>
            <input
              id="form-phone"
              type="tel"
              name="phone"
              placeholder="10 digit number"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? "input-error" : ""}
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="form-message">Message (optional)</label>
          <textarea
            id="form-message"
            name="message"
            placeholder="Write something (at least 10 characters if filled)..."
            value={formData.message}
            onChange={handleChange}
            rows="3"
            className={errors.message ? "input-error" : ""}
          />
          {errors.message && <span className="error">{errors.message}</span>}
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-primary">
            Submit Form
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleReset}
          >
            Clear
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="success-msg" role="status">
          <strong>Form submitted successfully!</strong>
          <p>
            Welcome, {submittedData.name} ({submittedData.email}).
          </p>
        </div>
      )}
    </section>
  );
};

export default Form;
