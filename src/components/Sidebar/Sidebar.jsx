import React from "react";
import styles from './Sidebar.module.css';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import HistoryIcon from '@mui/icons-material/History';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link, useLocation } from "react-router-dom";
import { doSignOut } from "../../firebase/auth";
import { useNavigate } from "react-router-dom";


const Sidebar=()=>{
    const navigate = useNavigate();

const handleLogout = async (e) => {
    e.preventDefault();
  try {
    await doSignOut(); 
    navigate('/login');
  } catch (error) {
    console.error("Error signing out:", error);
  }
};

    const location = useLocation();
    console.log(location);
    return(
        <div className={styles.sidebar}>
               <div className={styles.SidebarIcon}>
                <DescriptionRoundedIcon  style={{fontSize:'70px',color:'#dae0e7ff'}}/>
                <div className={styles.SideBarHeading}>Resume Screening</div>
               </div>

               <div className={styles.SidebarOptionsHolder}>
                           
                           <Link to={'/dashboard'} className={[styles.SidebarOptions,location.pathname === '/dashboard'?styles.SelectedOption:null].join(' ')}>
                  <DashboardIcon style={{fontSize:'20px'}}></DashboardIcon>
                    <span>Dashboard</span>
                    </Link>

                <Link to={'/history'}  className={[styles.SidebarOptions,location.pathname === '/history'?styles.SelectedOption:null].join(' ') }>
                    <HistoryIcon style={{fontSize:'20px'}}></HistoryIcon>
                    <span>History</span>
                    </Link>

                    <Link to={'/admin'}  className={[styles.SidebarOptions,location.pathname === '/admin'?styles.SelectedOption:null].join(' ')}>
                    <SupervisorAccountIcon  style={{fontSize:'20px'}}></SupervisorAccountIcon >
                    <span>Admin</span>
                    </Link>

                    <Link to={'/login'} className={styles.SidebarOptions} onClick={handleLogout} style={{cursor:'pointer'}}>
                    < LogoutIcon style={{fontSize:'20px'}}></LogoutIcon>
                    <span>LogOut</span>
                    </Link>

               </div>

        </div>
    )
}
export default Sidebar;