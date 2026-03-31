import React from 'react';
import styles from"./Navbar.module.css"

export default function Navbar() {
    return (
        <nav className={styles.Navbar}>
            <a href="/" className={styles.Home}>Home</a>
            <a href="/blog" className={styles.Blog}>Blog</a>
        </nav>
    );
}