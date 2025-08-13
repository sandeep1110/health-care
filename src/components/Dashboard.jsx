import React from 'react';
import HealthStatusCard from './HealthStatusCard';
import Calendar from './Calendar.jsx';
import UpcomingSchedule from './UpcomingSchedule';
import ActivityChart from './ActivityChart';
import '../styles/Dashboard.css';
import { healthStats } from '../data/healthData';
import { appointments } from '../data/appointments';
import bodyImage from '../assets/body.png'; 



const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="left-panel">
        <div className="body-status">
          <img src={bodyImage} alt="Boy" className="body-img" />
          <div className="health-cards">
            {healthStats.map((stat, index) => (
              <HealthStatusCard key={index} data={stat} />
            ))}
          </div>
        </div>

        <div className="activity-section">
          
          <ActivityChart />
        </div>
      </div>

      <div className="right-panel">
  <Calendar />
  
  

  <UpcomingSchedule />
</div>

    </div>
  );
};

export default Dashboard;