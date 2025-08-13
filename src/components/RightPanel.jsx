import React from 'react';
import './RightPanel.css';
import { FaTooth, FaHeart, FaBrain } from 'react-icons/fa';
import { MdRemoveRedEye } from 'react-icons/md';
import { GiArmBandage } from 'react-icons/gi';

const RightPanel = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = [25, 26, 27, 28, 29, 30, 31];

  return (
    <div className="right-panel">
      {/* Calendar Header */}
      <div className="calendar-header">
        <h4>October 2021</h4>
        <div className="calendar-controls">
          <button>{'<'}</button>
          <button>{'>'}</button>
        </div>
      </div>

      {/* Calendar Days */}
      <div className="calendar-days">
        {days.map((day, idx) => (
          <div key={day} className="calendar-day">
            <span>{day}</span>
            <span className={`date ${dates[idx] === 27 ? 'active' : ''}`}>{dates[idx]}</span>
          </div>
        ))}
      </div>

      {/* Time Slots */}
      <div className="time-slots">
        {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00'].map((time) => (
          <span key={time} className={`slot ${time === '09:00' ? 'selected' : ''}`}>
            {time}
          </span>
        ))}
      </div>

      {/* Scheduled Appointments */}
      <div className="appointments">
        <div className="appointment dentist">
          <div>
            <p>Dentist</p>
            <small>09:00–11:00 <br />Dr. Cameron Williamson</small>
          </div>
          <FaTooth />
        </div>
        <div className="appointment physiotherapy">
          <div>
            <p>Physiotherapy Appointment</p>
            <small>11:00–12:00 <br />Dr. Kevin Djones</small>
          </div>
          <GiArmBandage />
        </div>
      </div>

      {/* Upcoming Schedule */}
      <div className="upcoming">
        <h4>The Upcoming Schedule</h4>

        <div className="upcoming-item">
          <div>
            <p>Health checkup complete</p>
            <small>On Thursday, 11:00 AM</small>
          </div>
          <MdRemoveRedEye />
        </div>

        <div className="upcoming-item">
          <div>
            <p>Ophthalmologist</p>
            <small>On Thursday, 14:00 PM</small>
          </div>
          <MdRemoveRedEye />
        </div>

        <div className="upcoming-item">
          <div>
            <p>Cardiologist</p>
            <small>On Saturday, 12:00 AM</small>
          </div>
          <FaHeart />
        </div>

        <div className="upcoming-item">
          <div>
            <p>Neurologist</p>
            <small>On Saturday, 16:00 PM</small>
          </div>
          <FaBrain />
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
