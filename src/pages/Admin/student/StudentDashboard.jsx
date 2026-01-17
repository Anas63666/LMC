import { useState, useEffect } from 'react'
import { db } from '../../../config/firebase/firebaseconfig'
import { collection, query, where, getDocs } from "firebase/firestore";
import { useSelector } from 'react-redux';

const StudentDashboard = () => {
  const [studentInfo, setStudentInfo] = useState({
    name: '',
    email: '',
    enrolledCourses: 0
  });

  const { uid } = useSelector((state) => state.auth);

  // Student ki info aur courses fetch karo
  useEffect(() => {
    const getStudentData = async () => {
      if (!uid) return;

      // Student ki basic info nikalo
      const studentQuery = query(
        collection(db, "user"), 
        where("uid", "==", uid)
      );
      const studentSnapshot = await getDocs(studentQuery);
      
      let studentData = {};
      studentSnapshot.forEach((doc) => {
        studentData = doc.data();
      });

      // Student ke enrolled courses count nikalo
      const coursesQuery = query(
        collection(db, "assignedCourses"), 
        where("studentId", "==", uid)
      );
      const coursesSnapshot = await getDocs(coursesQuery);
      const coursesCount = coursesSnapshot.size;

      // State update karo
      setStudentInfo({
        name: studentData.name || 'N/A',
        email: studentData.email || 'N/A',
        enrolledCourses: coursesCount
      });
    }

    getStudentData();
  }, [uid]);

  return (
    <div>
      <div>
        <h1>Student Dashboard</h1>
        
        <div>
          <h3>Student Information</h3>
          
          <div>
            <div>
              <div>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p>Name</p>
                <p>{studentInfo.name}</p>
              </div>
            </div>
            
            <div>
              <div>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p>Email</p>
                <p>{studentInfo.email}</p>
              </div>
            </div>
            
            <div>
              <div>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <p>Enrolled Courses</p>
                <p>{studentInfo.enrolledCourses}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard