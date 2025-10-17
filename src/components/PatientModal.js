import React from 'react';

const PatientModal = ({ patient, onClose }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        <h2>{patient.name}'s Details</h2>
        <img src={patient.avatar} alt={patient.name} className="patient-avatar-large" />
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Contact:</strong> {patient.contact}</p>
        <p><strong>Details:</strong> {patient.details}</p>
      </div>
    </div>
  );
};

export default PatientModal;