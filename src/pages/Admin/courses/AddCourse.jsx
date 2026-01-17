import { useRef, useState } from 'react';
import { db } from '../../../config/firebase/firebaseconfig';
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from 'react-router';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import styles from './AddCourse.module.css';

const AddCourse = () => {
  const name = useRef();
  const description = useRef();
  const duration = useRef();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await addDoc(collection(db, "course"), {
        name: name.current.value,
        description: description.current.value,
        duration: `${duration.current.value} Months`
      });
      alert("Course added successfully!");
      navigate('/courses');
    } catch (e) {
      console.error("Error adding document: ", e);
      setError("Error adding course");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Add New Course</h1>
          <p className={styles.subtitle}>Create a new course for students</p>
        </div>
        <Button 
          variant="secondary" 
          size="sm"
          onClick={() => navigate('/courses')}
        >
          Back to List
        </Button>
      </div>
      
      <Card>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Course Name</label>
            <input 
              type="text" 
              placeholder="Enter course name" 
              ref={name}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Course Description</label>
            <textarea 
              placeholder="Enter course description" 
              ref={description}
              rows="4"
              required
              className={styles.textarea}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Course Duration (Months)</label>
            <input 
              type="number" 
              placeholder="Enter duration in months"
              ref={duration}
              required
              min="1"
              max="24"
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
            Add Course
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default AddCourse;