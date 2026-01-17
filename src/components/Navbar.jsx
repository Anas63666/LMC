import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase/firebaseconfig';
import { Link, useNavigate, useLocation } from 'react-router';
import { useSelector } from 'react-redux';
import Button from './ui/Button/Button';
import styles from './Navbar.module.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { role, isAuthenticated } = useSelector((state) => state.auth);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const logout = () => {
        signOut(auth).then(() => {
            navigate('/login');
        }).catch(() => {
            alert('Error occurred during logout');
        });
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    if (!isAuthenticated) {
        return null;
    }

    return (
        <nav className={styles.navbar}>
            <div className={styles.navbarContainer}>
                <div className={styles.navbarContent}>
                    {/* Logo/Brand */}
                    <div className={styles.navbarBrand}>
                        <Link to={'/'} className={styles.brandLink}>
                            <h1 className={styles.brandTitle}>LMS Portal</h1>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className={styles.navbarLinks}>
                        {role === 'Admin' && (
                            <>
                                <Link 
                                    to={'/'} 
                                    className={`${styles.navLink} ${isActive('/') ? styles.navLinkActive : ''}`}
                                >
                                    Dashboard
                                </Link>
                                <Link 
                                    to={'/courses'} 
                                    className={`${styles.navLink} ${isActive('/courses') ? styles.navLinkActive : ''}`}
                                >
                                    Courses
                                </Link>
                                <Link 
                                    to={'/students'} 
                                    className={`${styles.navLink} ${isActive('/students') ? styles.navLinkActive : ''}`}
                                >
                                    Students
                                </Link>
                                <Link 
                                    to={'/assign-course'} 
                                    className={`${styles.navLink} ${isActive('/assign-course') ? styles.navLinkActive : ''}`}
                                >
                                    Assign Course
                                </Link>
                            </>
                        )}
                        
                        {role === 'Student' && (
                            <>
                                <Link 
                                    to={'/my-courses'} 
                                    className={`${styles.navLink} ${isActive('/my-courses') ? styles.navLinkActive : ''}`}
                                >
                                    My Courses
                                </Link>
                                <Link 
                                    to={'/profile'} 
                                    className={`${styles.navLink} ${isActive('/profile') ? styles.navLinkActive : ''}`}
                                >
                                    Profile
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Desktop Logout Button */}
                    <div className={styles.navbarActions}>
                        <Button 
                            onClick={logout}
                            variant="secondary"
                            size="sm"
                        >
                            Logout
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        className={styles.mobileMenuToggle}
                        onClick={toggleMobileMenu}
                        aria-label="Toggle menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className={styles.mobileMenu}>
                        {role === 'Admin' && (
                            <>
                                <Link 
                                    to={'/'} 
                                    className={`${styles.mobileNavLink} ${isActive('/') ? styles.mobileNavLinkActive : ''}`}
                                    onClick={closeMobileMenu}
                                >
                                    Dashboard
                                </Link>
                                <Link 
                                    to={'/courses'} 
                                    className={`${styles.mobileNavLink} ${isActive('/courses') ? styles.mobileNavLinkActive : ''}`}
                                    onClick={closeMobileMenu}
                                >
                                    Courses
                                </Link>
                                <Link 
                                    to={'/students'} 
                                    className={`${styles.mobileNavLink} ${isActive('/students') ? styles.mobileNavLinkActive : ''}`}
                                    onClick={closeMobileMenu}
                                >
                                    Students
                                </Link>
                                <Link 
                                    to={'/assign-course'} 
                                    className={`${styles.mobileNavLink} ${isActive('/assign-course') ? styles.mobileNavLinkActive : ''}`}
                                    onClick={closeMobileMenu}
                                >
                                    Assign Course
                                </Link>
                            </>
                        )}
                        
                        {role === 'Student' && (
                            <>
                                <Link 
                                    to={'/my-courses'} 
                                    className={`${styles.mobileNavLink} ${isActive('/my-courses') ? styles.mobileNavLinkActive : ''}`}
                                    onClick={closeMobileMenu}
                                >
                                    My Courses
                                </Link>
                                <Link 
                                    to={'/profile'} 
                                    className={`${styles.mobileNavLink} ${isActive('/profile') ? styles.mobileNavLinkActive : ''}`}
                                    onClick={closeMobileMenu}
                                >
                                    Profile
                                </Link>
                            </>
                        )}
                        
                        <div className={styles.mobileMenuActions}>
                            <Button 
                                onClick={logout}
                                variant="secondary"
                                size="md"
                                className={styles.mobileLogoutButton}
                            >
                                Logout
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;