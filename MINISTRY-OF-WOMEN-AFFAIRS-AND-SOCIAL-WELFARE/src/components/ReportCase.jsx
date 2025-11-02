import React, { useState } from 'react';
import './ReportCase.css';

const ReportCase = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    caseDescription: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <div className="report-case">
      <h2>Report a Case</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </label>
        <label>
          Phone Number:
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
        </label>
        <label>
          Email (optional):
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </label>
        <label>
          Address (optional):
          <input type="text" name="address" value={formData.address} onChange={handleChange} />
        </label>
        <label>
          Case Description:
          <textarea name="caseDescription" value={formData.caseDescription} onChange={handleChange} required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ReportCase;