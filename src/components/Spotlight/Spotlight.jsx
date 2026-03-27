"use client";
import "./Spotlight.css";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SplitType from "split-type";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Spotlight = () => {
  const spotlightRef = useRef(null);

  useGSAP(
    () => {
      const scrollTriggerInstances = [];

      const initSpotlight = () => {
        new SplitType(".marquee-text-item h1", { types: "chars" });

        document
          .querySelectorAll(".marquee-container")
          .forEach((container, index) => {
            const marquee = container.querySelector(".marquee");
            const chars = container.querySelectorAll(".char");

            const marqueeTrigger = gsap.to(marquee, {
              x: index % 2 === 0 ? "5%" : "-15%",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "150% top",
                scrub: true,
              },
              force3D: true,
            });

            const charsTrigger = gsap.fromTo(
              chars,
              { fontWeight: 100 },
              {
                fontWeight: 900,
                duration: 1,
                ease: "none",
                stagger: {
                  each: 0.35,
                  from: index % 2 === 0 ? "end" : "start",
                  ease: "linear",
                },
                scrollTrigger: {
                  trigger: container,
                  start: "50% bottom",
                  end: "top top",
                  scrub: true,
                },
              }
            );

            if (marqueeTrigger.scrollTrigger) {
              scrollTriggerInstances.push(marqueeTrigger.scrollTrigger);
            }
            if (charsTrigger.scrollTrigger) {
              scrollTriggerInstances.push(charsTrigger.scrollTrigger);
            }
          });

        ScrollTrigger.refresh();
      };

      const waitForOtherTriggers = () => {
        const existingTriggers = ScrollTrigger.getAll();
        const hasPinnedTrigger = existingTriggers.some(
          (trigger) => trigger.vars && trigger.vars.pin
        );

        if (hasPinnedTrigger || existingTriggers.length > 0) {
          setTimeout(initSpotlight, 300);
        } else {
          initSpotlight();
        }
      };

      setTimeout(waitForOtherTriggers, 100);

      return () => {
        scrollTriggerInstances.forEach((trigger) => trigger.kill());
      };
    },
    { scope: spotlightRef }
  );

  return (
    <section className="spotlight" ref={spotlightRef}>
      <div className="marquees">
        <div className="marquee-container" id="marquee-1">
          <div className="marquee">
            <div className="marquee-img-item">
              <Image src="/godna/ABHIRAM-SANTHOSH/works/image-3.jpeg" alt="" fill sizes="25vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="marquee-img-item marquee-text-item">
              <h1>GODNA</h1>
            </div>
            <div className="marquee-img-item">
              <Image src="/godna/AJI-MURALI/works/IMG_2056.JPG" alt="" fill sizes="25vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="marquee-img-item">
              <Image src="/godna/AJI-MURALI/works/IMG_2057.JPG" alt="" fill sizes="25vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="marquee-img-item">
              <Image src="/godna/AJI-MURALI/works/IMG_2058.JPG" alt="" fill sizes="25vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>

        <div className="marquee-container" id="marquee-2">
          <div className="marquee">
            <div className="marquee-img-item">
              <img src="/godna/GIRI-SHANKAR/works/IMG_2045.JPG" alt="" />
            </div>
            <div className="marquee-img-item">
              <img src="/godna/GIRI-SHANKAR/works/IMG_2046.JPG" alt="" />
            </div>
            <div className="marquee-img-item">
              <img src="/godna/GIRI-SHANKAR/works/IMG_2052.JPG" alt="" />
            </div>
            <div className="marquee-img-item marquee-text-item">
              <h1>ARTISTS</h1>
            </div>
            <div className="marquee-img-item">
              <img src="/godna/GIRI-SHANKAR/works/IMG_2053.JPG" alt="" />
            </div>
          </div>
        </div>

        <div className="marquee-container" id="marquee-3">
          <div className="marquee">
            <div className="marquee-img-item">
              <img src="/godna/VISHAL-KUSHWAHA/works/IMG_2065.JPG" alt="" />
            </div>
            <div className="marquee-img-item marquee-text-item">
              <h1>TATTOO</h1>
            </div>
            <div className="marquee-img-item">
              <img src="/godna/VISHAL-KUSHWAHA/works/IMG_2066.JPG" alt="" />
            </div>
            <div className="marquee-img-item">
              <img src="/godna/VISHAL-KUSHWAHA/works/IMG_2067.JPG" alt="" />
            </div>
            <div className="marquee-img-item">
              <img src="/godna/VISHAL-KUSHWAHA/works/IMG_2068.JPG" alt="" />
            </div>
          </div>
        </div>

        <div className="marquee-container" id="marquee-4">
          <div className="marquee">
            <div className="marquee-img-item">
              <img src="/godna/YADHU-KRISHNA/works/IMG_2060.JPG" alt="" />
            </div>
            <div className="marquee-img-item">
              <img src="/godna/YADHU-KRISHNA/works/IMG_2061.JPG" alt="" />
            </div>
            <div className="marquee-img-item">
              <img src="/godna/YADHU-KRISHNA/works/IMG_2075.JPG" alt="" />
            </div>
            <div className="marquee-img-item marquee-text-item">
              <h1>STUDIO</h1>
            </div>
            <div className="marquee-img-item">
              <img src="/godna/YADHU-KRISHNA/works/IMG_2078.JPG" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Spotlight;
