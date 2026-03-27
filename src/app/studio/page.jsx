"use client";
import "./studio.css";
import Button from "@/components/Button/Button";
import Copy from "@/components/Copy/Copy";
import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

const Showreel = dynamic(() => import("@/components/Showreel/Showreel"));
const Spotlight = dynamic(() => import("@/components/Spotlight/Spotlight"));
const CTACard = dynamic(() => import("@/components/CTACard/CTACard"));
const Footer = dynamic(() => import("@/components/Footer/Footer"));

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
      <section className="hero">
        <div className="container">
          <div className="hero-content-main">
            <div className="hero-header">
              <Copy animateOnScroll={false} delay={0.25}>
                <h1>Godna Studio</h1>
              </Copy>
            </div>
            <div className="hero-footer">
              <Copy animateOnScroll={false} delay={0.5}>
                <p className="lg">
                  A collection of ink, soul, and story. From detailed line work to abstract geometry,
                  explore the diverse styles of our resident artists.
                </p>
              </Copy>
            </div>
          </div>
        </div>
      </section>

      <Showreel />

      <Spotlight />

      <CTACard />

      <Footer />
    </div>
  );
};

export default Page;
