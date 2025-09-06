import React from 'react'
import styles from './Admin.module.css'
const Admin = () => {
  return (
    <div className={styles.Admin}>
      <div className={styles.AdminBlock}>
        <div className={styles.AdminCard}>
          <h2>CodingHunger</h2>
          <p style={{ color: "blue" }}>hclguvi@gmail.com</p>
          <h3> Score :57%</h3>
          <p>
            Your resume highlights good technical skills, but you should
            quantify impact (e.g., “improved loading speed by 30%”). The project
            descriptions are clear, but some points are too generic — make them
            more action/results-focused. Try to keep consistency in tense (all
            past tense or all present tense)
          </p>
        </div>
        <div className={styles.AdminCard}>
          <h2>CodingHunger</h2>
          <p style={{ color: "blue" }}>hclguvi@gmail.com</p>
          <h3> Score :79%</h3>
          <p>
            it is having good technical skills in your resume quantify impact
            “improved loading speed by 30%” The project descriptions are clear,
            but some points are too generic — make them more
            action/results-focused. Try to keep consistency in tense (all past
            tense or all present tense)
          </p>
        </div>
        <div className={styles.AdminCard}>
          <h2>CodingHunger</h2>
          <p style={{ color: "blue" }}>hclguvi@gmail.com</p>
          <h3> Score :67%</h3>
          <p>
            Your resume shows strong project work, but adding measurable results
            (e.g., “reduced build time by 20%”) would strengthen it. The skills
            are well listed, yet some overlap — consider grouping for clarity.
            Ensure uniform formatting across sections to improve readability,
            and make bullet points more achievement-oriented rather than just
            descriptive.
          </p>
        </div>
        <div className={styles.AdminCard}>
          <h2>CodingHunger</h2>
          <p style={{ color: "blue" }}>hclguvi@gmail.com</p>
          <h3> Score :67%</h3>
          <p>
            Your resume highlights good technical skills, but you should
            quantify impact (e.g., “improved loading speed by 30%”). The project
            descriptions are clear, but some points are too generic — make them
            more action/results-focused. Try to keep consistency in tense (all
            past tense or all present tense)
          </p>
        </div>
      </div>
    </div>
  );
}

export default Admin