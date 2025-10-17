import React, { useState } from 'react';

const AddPatientForm = ({ onAddPatient, onCancel }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || !contact) {
      alert('Please fill in all fields.');
      return;
    }
    
    // Create a new patient object
    const newPatient = {
      id: Date.now(), // Use a timestamp for a simple unique ID
      name,
      age: parseInt(age, 10), // Ensure age is a number
      contact,
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`, // Get a random avatar
      details: 'Newly added patient via form.'
    };

    onAddPatient(newPatient); // Pass the new patient up to the parent
  };

  return (
    <div className="add-patient-form-container">
      <form onSubmit={handleSubmit} className="add-patient-form">
        <h3>Add New Patient</h3>
        <input 
          type="text" 
          placeholder="Full Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          type="number" 
          placeholder="Age" 
          value={age} 
          onChange={(e) => setAge(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Contact Number" 
          value={contact} 
          onChange={(e) => setContact(e.target.value)} 
          required 
        />
        <div className="form-buttons">
          <button type="submit">Add Patient</button>
          <button type="button" onClick={onCancel} className="cancel-button">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPatientForm;