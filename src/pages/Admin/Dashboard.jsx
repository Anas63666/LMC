import { useEffect, useState } from 'react';
import { db } from '../../config/firebase/firebaseconfig';
import { collection, query, where, getCountFromServer } from "firebase/firestore";
import Card from '../../components/ui/Card/Card';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const [studentcount, setStudentcount] = useState(0);
  const [coursecount, setCoursecount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCount = async () => {
      try {
        const studentQuery = query(
          collection(db, "user"),
          where("role", "==", "Student")
        );

        const [studentSnap, courseSnap] = await Promise.all([
          getCountFromServer(studentQuery),
          getCountFromServer(collection(db, "course")),
        ]);

        setStudentcount(studentSnap.data().count);
        setCoursecount(courseSnap.data().count);
      } catch (error) {
        console.error("Error fetching counts:", error);
      } finally {
        setLoading(false);
      }
    };

    getCount();
  }, []);

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboardHeader}>
        <h1 className={styles.dashboardTitle}>Admin Dashboard</h1>
        <p className={styles.dashboardSubtitle}>Welcome back! Here's an overview of your LMS</p>
      </div>

      <div className={styles.statsGrid}>
        {/* Students Card */}
        <Card hoverable className={styles.statCard}>
          <div className={styles.statContent}>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>Total Students</p>
              <h3 className={styles.statValue}>
                {loading ? '...' : studentcount.toLocaleString()}
              </h3>
            </div>
            <div className={styles.statIcon} style={{ backgroundColor: 'var(--color-primary-100)' }}>
              <svg 
                fill="none" 
                stroke="var(--color-primary-600)" 
                viewBox="0 0 24 24"
                className={styles.icon}
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" 
                />
              </svg>
            </div>
          </div>
        </Card>

        {/* Courses Card */}
        <Card hoverable className={styles.statCard}>
          <div className={styles.statContent}>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>Total Courses</p>
              <h3 className={styles.statValue}>
                {loading ? '...' : coursecount.toLocaleString()}
              </h3>
            </div>
            <div className={styles.statIcon} style={{ backgroundColor: 'var(--color-success-light)' }}>
              <svg 
                fill="none" 
                stroke="var(--color-success)" 
                viewBox="0 0 24 24"
                className={styles.icon}
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" 
                />
              </svg>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;