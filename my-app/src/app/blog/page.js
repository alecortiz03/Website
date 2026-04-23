import React from 'react';
import Navbar from "../components/Navbar/Navbar";
import Footer from '../components/Footer/Footer';
import Link from 'next/link';
import Image from 'next/image';
import './global.css';
import { getAllPosts } from '@/lib/blog';

export default function Blog() {
    const posts = getAllPosts();

    return (
        <div className="pageWrapper">
            <Navbar />

            <main className="pageContent">
                {posts.map((post) => (
                    <article key={post.slug} className="blogCard">
                        <Link
                            href={`/blog/${post.slug}`}
                            style={{ color: "inherit", textDecoration: "none" }}
                        >
                            <div className="blogContent">
                                <div className="imageWrap">
                                    <Image
                                        src={post.image}
                                        alt={post.imageAlt}
                                        fill
                                        className="blogImage"
                                    />
                                </div>

                                <div className="blogText">
                                    <h2 className="blogTitle">{post.title}</h2>
                                    <p className="blogDate">{post.date}</p>
                                    <p className='blogDescription'>{post.description}</p>
                                </div>
                            </div>
                        </Link>
                    </article>
                ))}
            </main>

            <Footer className="footer"/>
        </div>
    );
}