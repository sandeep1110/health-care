import React from 'react';
import '../styles/Calendar.css';
import { appointments } from '../data/appointments';

const Calendar = () => {
  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <span>October 2021</span>
        <div className="nav-arrows">
          <span>&lt;</span>
          <span>&gt;</span>
        </div>
      </div>
      <div className="calendar-grid">
        {['Mon', 'Tues', 'Wed', 'Thur', 'Fri', 'Sat', 'Sun'].map(day => (
          <div className="day-header" key={day}>{day}</div>
        ))}
        {appointments.map((day, index) => (
          <div className="calendar-day" key={index}>
            <div className="date">{day.date}</div>
            <div className="slots">
              {day.slots.map((slot, i) => (
                <div
                  key={i}
                  className={`slot ${slot.active ? 'active' : ''}`}
                >
                  {slot.time}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="calendar-tags">
        <div className="tag dentist">
          <span className="icon">🦷</span>
          <div>
            <strong>Dentist</strong><br />
            09:00–11:00<br />
            Dr. Cameron Williamson
          </div>
        </div>
        <div className="tag physio">
          <span className="icon">💪</span>
          <div>
            <strong>Physiotherapy Appointment</strong><br />
            11:00–12:00<br />
            Dr. Kevin Djones
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
