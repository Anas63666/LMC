import { useEffect, useState } from 'react'
import { db } from '../../config/firebase/firebaseconfig'
import { collection, query, where, getDocs } from "firebase/firestore";
import { useSelector } from 'react-redux';

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { uid } = useSelector((state) => state.auth);

  useEffect(() => {
    const getUserData = async () => {
      try {
        if (uid) {
          const q = query(
            collection(db, "user"),
            where("uid", "==", uid)
          );
          const querySnapshot = await getDocs(q);
          
          if (!querySnapshot.empty) {
            setUserData(querySnapshot.docs[0].data());
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };

    getUserData();
  }, [uid]);

  if (loading) {
    return (
      <div>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div>
        <h2>Student Profile</h2>
        
        {userData ? (
          <div>
            <div>
              <div>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
            
            <div>
              <div>
                <p>Name</p>
                <p>{userData.name || 'N/A'}</p>
              </div>
              
              <div>
                <p>Email</p>
                <p>{userData.email}</p>
              </div>
              
              <div>
                <p>Role</p>
                <span>
                  {userData.role}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <p>No user data found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;