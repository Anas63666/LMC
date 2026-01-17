// Utility to create an admin user
// Run this in your browser console on the login page to create an admin user

import { createUserWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase/firebaseconfig";

export const createAdminUser = async () => {
  try {
    // Create admin user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      "admin@lms.com",
      "password123"
    );
    
    const user = userCredential.user;
    
    // Add admin user data to Firestore
    await addDoc(collection(db, "user"), {
      name: "Admin User",
      email: "admin@lms.com",
      uid: user.uid,
      role: "Admin"
    });
    
    console.log("Admin user created successfully!");
    console.log("Email: admin@lms.com");
    console.log("Password: password123");
    
    // Sign out after creating
    await auth.signOut();
    
    return true;
  } catch (error) {
    console.error("Error creating admin user:", error);
    return false;
  }
};

export const createStudentUser = async () => {
  try {
    // Create student user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      "student@lms.com",
      "password123"
    );
    
    const user = userCredential.user;
    
    // Add student user data to Firestore
    await addDoc(collection(db, "user"), {
      name: "Test Student",
      email: "student@lms.com",
      uid: user.uid,
      role: "Student"
    });
    
    console.log("Student user created successfully!");
    console.log("Email: student@lms.com");
    console.log("Password: password123");
    
    // Sign out after creating
    await auth.signOut();
    
    return true;
  } catch (error) {
    console.error("Error creating student user:", error);
    return false;
  }
};

// Make functions available globally for console use
window.createAdminUser = createAdminUser;
window.createStudentUser = createStudentUser;