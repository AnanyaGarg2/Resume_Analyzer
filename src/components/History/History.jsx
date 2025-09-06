import React from 'react'
import styles from './History.module.css'
import {Skeleton} from '@mui/material';

const History = () => {
  return (
    <div className={styles.History}>
      <div className={styles.HistoryCardBlock}>
      <Skeleton
      varient ="rectangular"
      width={266}
      height={200}
      sx={{borderRadius :'20px'}} />

        <div className={styles.HistoryCard}>
          <div className={styles.cardPercentage}>80%</div>
          <h2>front-end-developer</h2>
          <p>Resume Name : Resume.pdf</p>
          <p>
            A frontend developer in a resume-building application designs and
            builds the user-facing part of the app. They create clean,
            responsive, and interactive interfaces where users can enter
            details, preview resumes in real time, and customize templates. They
            handle forms, styling, and export features (PDF/DOCX), and ensure
            smooth integration with backend/AI services for suggestions and
            scoring.
          </p>
          <p>Dated :202-08-06</p>
        </div>

        <div className={styles.HistoryCard}>
          <div className={styles.cardPercentage}>80%</div>
          <h2>front-end-developer</h2>
          <p>Resume Name : Resume.pdf</p>
          <p>
            A frontend developer in a resume-building application designs and
            builds the user-facing part of the app. They create clean,
            responsive, and interactive interfaces where users can enter
            details, preview resumes in real time, and customize templates. They
            handle forms, styling, and export features (PDF/DOCX), and ensure
            smooth integration with backend/AI services for suggestions and
            scoring.
          </p>
          <p>Dated :202-08-06</p>
        </div>

        <div className={styles.HistoryCard}>
          <div className={styles.cardPercentage}>80%</div>
          <h2>front-end-developer</h2>
          <p>Resume Name : Resume.pdf</p>
          <p>
            A frontend developer in a resume-building application designs and
            builds the user-facing part of the app. They create clean,
            responsive, and interactive interfaces where users can enter
            details, preview resumes in real time, and customize templates. They
            handle forms, styling, and export features (PDF/DOCX), and ensure
            smooth integration with backend/AI services for suggestions and
            scoring.
          </p>
          <p>Dated :202-08-06</p>
        </div>

        <div className={styles.HistoryCard}>
          <div className={styles.cardPercentage}>80%</div>
          <h2>front-end-developer</h2>
          <p>Resume Name : Resume.pdf</p>
          <p>
            A frontend developer in a resume-building application designs and
            builds the user-facing part of the app. They create clean,
            responsive, and interactive interfaces where users can enter
            details, preview resumes in real time, and customize templates. They
            handle forms, styling, and export features (PDF/DOCX), and ensure
            smooth integration with backend/AI services for suggestions and
            scoring.
          </p>
          <p>Dated :202-08-06</p>
        </div>
      </div>
    </div>
  );
}

export default History