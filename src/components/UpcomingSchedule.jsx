import React from 'react';
import '../styles/UpcomingSchedule.css';

const upcomingEvents = [
  {
    day: 'On Thursday',
    items: [
      { title: 'Health checkup complete', time: '11:00 AM', icon: '🩺' },
      { title: 'Ophthalmologist', time: '14:00 PM', icon: '👁️' }
    ]
  },
  {
    day: 'On Saturday',
    items: [
      { title: 'Cardiologist', time: '12:00 AM', icon: '❤️' },
      { title: 'Neurologist', time: '16:00 PM', icon: '🧠' }
    ]
  }
];

const UpcomingSchedule = () => {
  return (
    <div className="schedule-section">
      <h3 className="schedule-title">The Upcoming Schedule</h3>
      {upcomingEvents.map((event, index) => (
        <div key={index} className="day-schedule">
          <h5 className="schedule-day">{event.day}</h5>
          <div className="schedule-cards">
            {event.items.map((item, idx) => (
              <div key={idx} className="schedule-card">
                <span className="icon">{item.icon}</span>
                <div>
                  <p className="title">{item.title}</p>
                  <p className="time">{item.time}</p>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UpcomingSchedule;
