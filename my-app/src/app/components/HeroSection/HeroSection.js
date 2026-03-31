import React from "react";
import Image from "next/image";
import styles from "./HeroSection.module.css";
import AlecImage from "./Assets/Alec8Bit.png";
export default function HeroSection() {
    return (
        <section className={styles.Container}>
            <div className={styles.LeftSide}>
                <div className={styles.TitleSection}>
                    <h1 className={styles.TitleText}>Who Am I?</h1>
                </div>
                <div className={styles.Description}>
                    <p className={styles.DescriptionText}>Ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
            </div>
            <div className={styles.RightSide}>
                <Image
                    src={AlecImage}
                    alt="Alec 8 bit"
                    fill
                    className={styles.Alec}
                />
            </div>
        </section>
    );
}