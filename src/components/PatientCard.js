import React from 'react';

const PatientCard = ({ patient, onViewDetails }) => {
  return (
    <div className="patient-card">
      <img src={patient.avatar} alt={patient.name} className="patient-avatar" />
      <h3>{patient.name}</h3>
      <p>Age: {patient.age}</p>
      <p>Contact: {patient.contact}</p>
      <button onClick={() => onViewDetails(patient)}>View Details</button>
    </div>
  );
};

export default PatientCard;