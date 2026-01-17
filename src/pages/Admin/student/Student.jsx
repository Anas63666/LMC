import { useState, useEffect } from 'react';
import { db } from '../../../config/firebase/firebaseconfig';
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { Link } from 'react-router';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import styles from './Student.module.css';

const Student = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "user"), where("role", "==", "Student"));
      const querySnapshot = await getDocs(q);
      setData(
        querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Error loading students");
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async (studentId, studentName) => {
    if (window.confirm(`Are you sure you want to delete "${studentName}"?`)) {
      setDeleting(studentId);
      try {
        // Delete student document
        await deleteDoc(doc(db, "user", studentId));
        
        // Also delete assigned courses for this student
        const assignedCoursesQuery = query(
          collection(db, "assignedCourses"), 
          where("studentId", "==", data.find(s => s.id === studentId)?.uid)
        );
        const assignedCoursesSnapshot = await getDocs(assignedCoursesQuery);
        
        // Delete all assigned courses
        const deletePromises = assignedCoursesSnapshot.docs.map(courseDoc => 
          deleteDoc(doc(db, "assignedCourses", courseDoc.id))
        );
        await Promise.all(deletePromises);
        
        alert("Student deleted successfully!");
        // Refresh data
        getData();
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("Error deleting student");
      } finally {
        setDeleting(null);
      }
    }
  };
  
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Students List</h1>
          <p className={styles.subtitle}>Manage all students in the system</p>
        </div>
        <Link to="/students/add">
          <Button variant="primary">
            <svg className={styles.buttonIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add New Student
          </Button>
        </Link>
      </div>
      
      {loading ? (
        <Card>
          <div className={styles.emptyState}>
            <p>Loading students...</p>
          </div>
        </Card>
      ) : data.length === 0 ? (
        <Card>
          <div className={styles.emptyState}>
            <svg className={styles.emptyIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h3>No students available</h3>
            <p>Get started by adding your first student</p>
            <Link to="/students/add">
              <Button variant="primary" size="sm">Add Student</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <Card>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.uid}>
                    <td>
                      <div className={styles.nameCell}>
                        <div className={styles.avatar}>
                          {item.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className={styles.name}>{item.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className={styles.email}>{item.email}</span>
                    </td>
                    <td>
                      <span className={styles.badge}>{item.role}</span>
                    </td>
                    <td>
                      <button
                        onClick={() => deleteStudent(item.id, item.name)}
                        disabled={deleting === item.id}
                        className={styles.deleteButton}
                        title="Delete Student"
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Student;