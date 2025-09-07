import React, { useEffect, useState } from "react";
import styles from './Dashboard.module.css';
import Skeleton from '@mui/material/Skeleton';
import ScoreboardIcon from '@mui/icons-material/Scoreboard';
import { getAuth, onAuthStateChanged } from "firebase/auth";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser); // contains displayName, email, photoURL
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe(); // cleanup
  }, [auth]);

  return (
    <>
      <div className={styles.Dashboard}>
        <div className={styles.DashboardLeft}>
          <div className={styles.DashboardHeader}>
            <div className={styles.DashboardHeaderTitle}>Smart Resume Screening</div>
            <div className={styles.DashboardHeaderLargeTitle}>Resume Match Score</div>
          </div>

          <div className={styles.alertInfo}>
            <div>⚠️Important Instructions</div>
            <div className={styles.dashboardInstructions}>
              <div>1. Please paste the complete job description in the "Job Description" Section</div>
              <div>2. Upload your resume in the "Upload Resume" Section</div>
              <div>3. Only pdf with .pdf extension are accepted</div>
            </div>
          </div>

          <div className={styles.DashboardUploadResume}>
            <div className={styles.DashboardResumeBlock}>Upload Your Resume</div>
            <div className={styles.DashboardInputField}>
              <label htmlFor="inputField" className={styles.analyzeAIBtn}>Upload Resume</label>
              <input type='file' accept=".pdf" id='inputField' />
            </div>
          </div>

          <div className={styles.jobDesc}>
            <textarea className={styles.textArea} placeholder="Paste the Job Description" rows={10} cols={50}></textarea>
            <div className={styles.AnalyzeBtn}>Analyze</div>
          </div>
        </div>

        <div className={styles.DashboardRight}>
          <div className={styles.DashboardRightTopCard}>
            <div>Analyze with AI</div>
            {user?.photoURL ? (
              <img className={styles.profileImg} src={user.photoURL} alt="Profile" />
            ) : (
              <Skeleton variant="circular" width={80} height={80} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
