"use client";
import "./contact.css";
import Button from "@/components/Button/Button";
import Copy from "@/components/Copy/Copy";
import Footer from "@/components/Footer/Footer";
import { useRef } from "react";

const Page = () => {
  const containerRef = useRef(null);

  return (
    <section className="contact screensaver-container" ref={containerRef}>
      <div className="contact-copy">
        <div className="contact-col">
          <Copy delay={0.8}>
            <h2>Things in motion stay interesting</h2>
          </Copy>
        </div>

        <div className="contact-col">
          <div className="contact-group">
            <Copy delay={0.8}>
              <p className="sm">Focus</p>
              <p>Motion Worlds</p>
              <p>Dream Engineering</p>
              <p>Strange Branding</p>
            </Copy>
          </div>

          <div className="contact-group">
            <Copy delay={1.2}>
              <p className="sm">Base</p>
              <p>Old Harbour District, Oslo</p>
            </Copy>
          </div>

          <div className="contact-mail">
            <Button delay={1.3} href="mailto:hi@godna.com">
              hi@godna.com
            </Button>
            <p style={{ marginTop: "0.5rem", color: "#fff" }}>+91 98765 43210</p>
          </div>

          <div className="contact-group">
            <Copy delay={1.4}>
              <p className="sm">Credits</p>
              <p>Edition 2025</p>
            </Copy>
          </div>
        </div>
      </div>

      <div className="contact-footer">
        <div className="container">
          <Copy delay={1.6} animateOnScroll={false}>
            <p className="sm">Made in Motion</p>
          </Copy>

          <div className="contact-socials">
            <Button href="https://instagram.com" variant="dark">Instagram</Button>
          </div>
          <Copy delay={2} animateOnScroll={false}>
            <p className="sm">&copy; Godna</p>
          </Copy>
        </div>
      </div>
    </section>
  );
};

export default Page;
