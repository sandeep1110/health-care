// src/data/navigation.js
import { FaTachometerAlt, FaHistory, FaCalendarAlt, FaStethoscope, FaChartBar, FaComments, FaLifeRing ,FaCog} from 'react-icons/fa';

export const navigationLinks = [
  { label: 'Dashboard', icon: FaTachometerAlt, active: true },
  { label: 'History', icon: FaHistory },
  { label: 'Calendar', icon: FaCalendarAlt },
  { label: 'Appointments', icon: FaStethoscope },
  { label: 'Statistics', icon: FaChartBar },
];

export const bottomLinks = [
  { label: 'Chat', icon: FaComments },
  { label: 'Support', icon: FaLifeRing },
];
export const bottomLink =[
  {
    label: 'settings', icon:FaCog 
  }
]