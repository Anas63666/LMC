import { useState, useEffect } from 'react';
import { db } from '../../config/firebase/firebaseconfig';
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import Card from '../../components/ui/Card/Card';
import Button from '../../components/ui/Button/Button';
import styles from './AssignCourse.module.css';

const AssignCourse = () => {
  // States
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [loading, setLoading] = useState(false);

  // Firestore se students ko fetch karo
  const getStudents = async () => {
    const q = query(collection(db, "user"), where("role", "==", "Student"));
    const querySnapshot = await getDocs(q);
    const studentsList = [];
    
    querySnapshot.forEach((doc) => {
      studentsList.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    setStudents(studentsList);
  }

  // Firestore se courses ko fetch karo
  const getCourses = async () => {
    const querySnapshot = await getDocs(collection(db, "course"));
    const coursesList = [];
    
    querySnapshot.forEach((doc) => {
      coursesList.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    setCourses(coursesList);
  }

  // Jab page load ho to students aur courses load karo
  useEffect(() => {
    getStudents();
    getCourses();
  }, []);

  // Course assign karne ka function
  const handleAssignCourse = async (e) => {
    e.preventDefault();
    
    // Check karo ke dono select kiye hain ya nahi
    if (!selectedStudent || !selectedCourse) {
      alert("Please select both student and course");
      return;
    }

    setLoading(true);

    // Student aur course ki details nikalo
    const student = students.find(s => s.id === selectedStudent);
    const course = courses.find(c => c.id === selectedCourse);

    try {
      // Firestore mein save karo
      await addDoc(collection(db, "assignedCourses"), {
        studentId: student.uid, // uid use karo, document ID nahi
        studentName: student.name,
        studentEmail: student.email,
        courseId: selectedCourse,
        courseName: course.name,
        duration: course.duration,
        assignedDate: new Date().toISOString()
      });

      alert("Course assigned successfully!");
      
      // Form ko reset karo
      setSelectedStudent('');
      setSelectedCourse('');
    } catch (error) {
      console.error("Error assigning course:", error);
      alert("Error assigning course");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Assign Course to Student</h1>
        <p className={styles.subtitle}>Select a student and course to create an assignment</p>
      </div>
      
      <Card>
        <form onSubmit={handleAssignCourse} className={styles.form}>
          {/* Student Select Dropdown */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Select Student</label>
            <select 
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              required
              className={styles.select}
            >
              <option value="">-- Select Student --</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} ({student.email})
                </option>
              ))}
            </select>
          </div>

          {/* Course Select Dropdown */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Select Course</label>
            <select 
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              required
              className={styles.select}
            >
              <option value="">-- Select Course --</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <Button 
            type="submit"
            loading={loading}
            className={styles.submitButton}
          >
            Assign Course
          </Button>
        </form>
      </Card>
    </div>
  )
}

export default AssignCourse
