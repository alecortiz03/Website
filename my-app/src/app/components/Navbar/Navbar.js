"use client";

import React from 'react';
import styles from "./Navbar.module.css";
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import CannabisNug from './Assets/Cannabis8Bit.png';
import Link from 'next/link';

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className={styles.Navbar}>
            <Image src={CannabisNug} alt="Cannabis Nug" className={styles.CannabisNug}/>

            <Link
                href="/"
                className={`${styles.Home} ${pathname === "/" ? styles.Active : ""}`}
            >
                Home
            </Link>

            <Link
                href="/blog"
                className={`${styles.Blog} ${pathname === "/blog" ? styles.Active : ""}`}
            >
                Blog
            </Link>
        </nav>
    );
}