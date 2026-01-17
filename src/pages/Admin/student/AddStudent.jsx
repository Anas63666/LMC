import { useRef, useState } from 'react';
import { db } from '../../../config/firebase/firebaseconfig';
import { collection, addDoc } from "firebase/firestore"; 
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router';
import Card from '../../../components/ui/Card/Card';
import Input from '../../../components/ui/Input/Input';
import Button from '../../../components/ui/Button/Button';
import styles from './AddStudent.module.css';

// Secondary Firebase app for creating users without affecting current session
const secondaryApp = initializeApp({
  apiKey: "AIzaSyANp-RQJYafy4DVCaImi0lX1JGNITAcXGc",
  authDomain: "react-lms-965f2.firebaseapp.com",
  projectId: "react-lms-965f2",
  storageBucket: "react-lms-965f2.firebasestorage.app",
  messagingSenderId: "673552128758",
  appId: "1:673552128758:web:1f8b38486ec3b0eaefead7",
  measurementId: "G-T9Y7XDKVNR"
}, "secondary");

const secondaryAuth = getAuth(secondaryApp);

const AddStudent = () => {
  const name = useRef();
  const email = useRef();
  const password = useRef();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Use secondary auth to create user without affecting current session
      const userCredential = await createUserWithEmailAndPassword(
        secondaryAuth, 
        email.current.value, 
        password.current.value
      );
      const user = userCredential.user;
      
      // Save student data
      await sendData(user.uid);
      
      // Sign out from secondary auth
      await secondaryAuth.signOut();
      
      alert("Student added successfully!");
      navigate('/students');
    } catch (error) {
      console.log(error);
      setError(error.message || "Error creating student");
    } finally {
      setLoading(false);
    }
  };
  
  const sendData = async (id) => {
    try {
      await addDoc(collection(db, "user"), {
        name: name.current.value,
        email: email.current.value,
        uid: id,
        role: "Student"
      });
    } catch (e) {
      console.error("Error adding document: ", e);
      throw e;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Add New Student</h1>
          <p className={styles.subtitle}>Create a new student account</p>
        </div>
        <Button 
          variant="secondary" 
          size="sm"
          onClick={() => navigate('/students')}
        >
          Back to List
        </Button>
      </div>
      
      <Card>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Student Name</label>
            <input 
              type="text" 
              placeholder="Enter student name" 
              ref={name}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email</label>
            <input 
              type="email" 
              placeholder="Enter email address" 
              ref={email}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Password</label>
            <input 
              type="password" 
              placeholder="Enter password (min 6 characters)" 
              ref={password}
              required
              minLength="6"
              className={styles.input}
            />
          </div>

          {error && (
            <div className={styles.errorMessage}>
              {error}
            </div>
          )}

          <Button 
            type="submit"
            loading={loading}
            className={styles.submitButton}
          >
            Add Student
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default AddStudent;