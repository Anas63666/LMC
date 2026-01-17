import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "../../config/firebase/firebaseconfig";
import { useNavigate } from "react-router";
import Card from "../../components/ui/Card/Card";
import Input from "../../components/ui/Input/Input";
import Button from "../../components/ui/Button/Button";
import styles from "./Login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      const q = query(
        collection(db, "user"), 
        where("uid", "==", user.uid)
      );

      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError("User data not found in Firestore");
        return;
      }

      const userData = querySnapshot.docs[0].data();

      userData.role === "Admin" ? navigate('/') : navigate('/profile');

    } catch (error) {
      console.error("Login error:", error);
      
      // Provide user-friendly error messages
      switch (error.code) {
        case 'auth/invalid-credential':
          setError("Invalid email or password. Please check your credentials and try again.");
          break;
        case 'auth/user-not-found':
          setError("No account found with this email address.");
          break;
        case 'auth/wrong-password':
          setError("Incorrect password. Please try again.");
          break;
        case 'auth/invalid-email':
          setError("Please enter a valid email address.");
          break;
        case 'auth/user-disabled':
          setError("This account has been disabled.");
          break;
        case 'auth/too-many-requests':
          setError("Too many failed login attempts. Please try again later.");
          break;
        default:
          setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginWrapper}>
        <div className={styles.loginHeader}>
          <h1 className={styles.loginTitle}>LMS Portal</h1>
          <p className={styles.loginSubtitle}>Sign in to your account</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className={styles.loginForm}>
            <Input
              type="email"
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              type="password"
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <div className={styles.errorMessage}>
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              loading={loading}
              className={styles.loginButton}
            >
              Login
            </Button>
          </form>

          {/* Demo credentials for testing */}
          <div className={styles.demoCredentials}>
            <h4>Demo Credentials:</h4>
            <p><strong>Admin:</strong> admin@lms.com / password123</p>
            <p><strong>Student:</strong> student@lms.com / password123</p>
            <small>Note: You need to create these users first using the Add Student page</small>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;