"use client";
import "./home.css";
import dynamic from "next/dynamic";
import TeamCards from "@/components/TeamCards/TeamCards";
import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Copy from "@/components/Copy/Copy";
import StorySlides from "@/components/StorySlides/StorySlides";
import Preloader from "@/components/Preloader/Preloader";

const Spotlight = dynamic(() => import("@/components/Spotlight/Spotlight"));
const CTACard = dynamic(() => import("@/components/CTACard/CTACard"));
const Footer = dynamic(() => import("@/components/Footer/Footer"));
const FeaturedWork = dynamic(() => import("@/components/FeaturedWork/FeaturedWork"));
const ClientReviews = dynamic(() => import("@/components/ClientReviews/ClientReviews"));

gsap.registerPlugin(ScrollTrigger);

const Page = () => {
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh(true);
    });

    const onLoad = () => ScrollTrigger.refresh(true);
    window.addEventListener("load", onLoad, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div className="studio-page">
      <Preloader />
      <StorySlides />

      <section className="studio-copy">
        <div className="container">


          <Copy animateOnScroll={true}>
            <p className="lg">
              Godna is a creative studio shaping digital worlds through
              motion, color, and story. We blend art and technology to create
              visuals that move not only on screen but in emotion. Every project
              is treated like a short film, designed to feel alive, cinematic,
              and intentional.
            </p>

            <p className="lg">
              Our work explores the edges of digital expression, from still
              sketches to fluid 3D experiences. We collaborate with brands,
              artists, and creators who believe design can feel like art and art
              can solve real problems. We like ideas that start strange and end
              beautiful.
            </p>
          </Copy>
        </div>
      </section>

      <section className="featured-work">
        <div className="container">
          <div className="featured-work-header-content">
            <div className="featured-work-header">
              <Copy animateOnScroll={true} delay={0.25}>
                <h1>Featured Work</h1>
              </Copy>
            </div>

            <div className="arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                viewBox="0 0 32 32"
                fill="none"
                className="icon"
              >
                <path
                  d="M16 26.6665L16 5.33317"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M22.6667 19.9999L16 26.6665L9.33337 19.9998"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </div>

            <div className="featured-work-header-copy">
              <Copy animateOnScroll={true} delay={0.25}>
                <p className="lg">
                  From motion to concept, pieces born from quiet sketches, late
                  nights, and just the right amount of chaos.
                </p>
              </Copy>
            </div>
          </div>

          <FeaturedWork />
        </div>
      </section>



      <TeamCards />

      <Spotlight />

      <CTACard />

      <section className="client-reviews-header-container" style={{ paddingTop: "8rem" }}>
        <div className="container">
          <div className="client-reviews-header-content">
            <div className="client-reviews-header">
              <Copy animateOnScroll={true} delay={0.25}>
                <h1>Client Stories</h1>
              </Copy>
            </div>

            <div className="arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                viewBox="0 0 32 32"
                fill="none"
                className="icon"
              >
                <path
                  d="M16 26.6665L16 5.33317"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M22.6667 19.9999L16 26.6665L9.33337 19.9998"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </div>

            <div className="client-reviews-header-copy">
              <Copy animateOnScroll={true} delay={0.25}>
                <p className="lg">
                  Unfiltered thoughts from the people who survived our creative
                  process. Or at least that’s what they told us.
                </p>
              </Copy>
            </div>
          </div>
        </div>
      </section>

      <ClientReviews />

      <Footer />
    </div>
  );
};

export default Page;
