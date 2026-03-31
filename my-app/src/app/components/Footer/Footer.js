import React from 'react';
import styles from './footer.module.css';
import background from './Assets/footerBackground.png';
export default function Footer() {
    return (
        <footer className={styles.footer}>
            <p>© 2024 My Portfolio. All rights reserved.</p>
        </footer>
    );
}