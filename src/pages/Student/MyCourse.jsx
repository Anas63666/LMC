import { useState, useEffect } from 'react'
import { db } from '../../config/firebase/firebaseconfig'
import { collection, query, where, getDocs } from "firebase/firestore";
import { useSelector } from 'react-redux';

const MyCourse = () => {
  const [myCourses, setMyCourses] = useState([]);
  const { uid } = useSelector((state) => state.auth);

  // Jab page load ho to courses load karo
  useEffect(() => {
    // Student ke courses fetch karo
    const getMyCourses = async () => {
      if (!uid) return;
      
      // Pehle assignedCourses se student ki courses nikalo
      const q = query(
        collection(db, "assignedCourses"), 
        where("studentId", "==", uid)
      );
      
      const querySnapshot = await getDocs(q);
      const coursesList = [];
      
      querySnapshot.forEach((doc) => {
        coursesList.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setMyCourses(coursesList);
    }

    getMyCourses();
  }, [uid]);

  return (
    <div>
      <div>
        <h1>My Courses</h1>
        
        {myCourses.length === 0 ? (
          <div>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <p>No courses assigned yet</p>
          </div>
        ) : (
          <div>
            {myCourses.map(course => (
              <div key={course.id}>
                <div>
                  <div>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                </div>
                <h3>{course.courseName}</h3>
                <div>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Duration: {course.duration || 'N/A'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyCourse