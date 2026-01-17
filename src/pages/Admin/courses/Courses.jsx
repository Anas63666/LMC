import { useEffect, useState } from 'react';
import { db } from '../../../config/firebase/firebaseconfig';
import { collection, query, getDocs, deleteDoc, doc } from "firebase/firestore";
import { Link } from 'react-router';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import styles from './Courses.module.css';

const Courses = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "course"));
      const querySnapshot = await getDocs(q);
      setData(
        querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    } catch (error) {
      console.error("Error fetching courses:", error);
      alert("Error loading courses");
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (courseId, courseName) => {
    if (window.confirm(`Are you sure you want to delete "${courseName}"?`)) {
      setDeleting(courseId);
      try {
        await deleteDoc(doc(db, "course", courseId));
        alert("Course deleted successfully!");
        // Refresh data
        getData();
      } catch (error) {
        console.error("Error deleting course:", error);
        alert("Error deleting course");
      } finally {
        setDeleting(null);
      }
    }
  };
   
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>All Courses</h1>
          <p className={styles.subtitle}>Manage all courses in the system</p>
        </div>
        <Link to="/courses/add">
          <Button variant="primary">
            <svg className={styles.buttonIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add New Course
          </Button>
        </Link>
      </div>
      
      {loading ? (
        <Card>
          <div className={styles.emptyState}>
            <p>Loading courses...</p>
          </div>
        </Card>
      ) : data.length === 0 ? (
        <Card>
          <div className={styles.emptyState}>
            <svg className={styles.emptyIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <h3>No courses available</h3>
            <p>Get started by adding your first course</p>
            <Link to="/courses/add">
              <Button variant="primary" size="sm">Add Course</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className={styles.coursesGrid}>
          {data.map((item) => (
            <Card key={item.id} hoverable className={styles.courseCard}>
              <div className={styles.courseHeader}>
                <h2 className={styles.courseName}>{item.name}</h2>
                <button
                  onClick={() => deleteCourse(item.id, item.name)}
                  disabled={deleting === item.id}
                  className={styles.deleteButton}
                  title="Delete Course"
                >
                  {deleting === item.id ? (
                    <svg className={styles.spinner} viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.25" />
                      <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" opacity="0.75" />
                    </svg>
                  ) : (
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  )}
                </button>
              </div>
              <p className={styles.courseDescription}>{item.description}</p>
              <div className={styles.courseDuration}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{item.duration}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;