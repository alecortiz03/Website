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
                    <p className={styles.DescriptionText}>I’m Alec Ortiz!

I make stuff. Code, videos, photos, AI projects, whatever I am currently obsessed with that week!

My brain moves fast, which means I am usually juggling ideas, testing things, and building something new. It also means I will randomly learn an entire technology stack at 2am because it sounded interesting… and now I have to see it through!

I am really into tech, AI, and creative work. Also anime. Yes, especially One Piece! No, I will not skip arcs. Ever.

This is the part where I am supposed to sound super professional, but honestly I just like creating things that feel cool, useful, or interesting! Preferably all three at once.

Anyway, that’s me!
You can scroll now… or don’t. I am not your boss</p>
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