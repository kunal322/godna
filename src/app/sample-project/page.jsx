"use client";
import "./sample-project.css";
import Footer from "@/components/Footer/Footer";
import Copy from "@/components/Copy/Copy";
import { useSearchParams } from "next/navigation";
import { artists } from "@/data/artists";
import { Suspense, useMemo } from "react";
import { useViewTransition } from "@/hooks/useViewTransition";
import Image from "next/image";

const ProjectContent = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { navigateWithTransition } = useViewTransition();

  const artistIndex = useMemo(() => {
    return artists.findIndex((a) => a.id === id);
  }, [id]);

  const artist = artistIndex !== -1 ? artists[artistIndex] : artists[0];

  const nextArtistIndex = (artistIndex + 1) % artists.length;
  const nextArtist = artists[nextArtistIndex];

  return (
    <div className="sample-project-page">
      <section className="project-header">
        <Copy delay={0.75}>
          <p className="lg">{artist.title[0]} {artist.title[1]}</p>
          <h1>{artist.name}</h1>
        </Copy>
      </section>

      <section className="project-banner-img">
        <div className="project-banner-img-wrapper">
          <Image src={artist.bannerImg} alt={artist.name} fill sizes="100vw" style={{ objectFit: "cover" }} priority />
        </div>
      </section>

      <section className="project-details">
        <Copy animateOnScroll={true}>
          <div className="details">
            <p>Artist</p>
            <h3>
              {artist.fullDescription}
            </h3>
          </div>

          <div className="details">
            <p>Year</p>
            <h3>{artist.year}</h3>
          </div>

          <div className="details">
            <p>Style</p>
            <h3>{artist.style}</h3>
          </div>

          <div className="details">
            <p>Medium</p>
            <h3>{artist.medium}</h3>
          </div>

          <div className="details">
            <p>Studio</p>
            <h3>Godna</h3>
          </div>
        </Copy>
      </section>

      <section className="project-images">
        <div className="project-images-container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {artist.gallery.map((img, index) => (
            <div className="project-img" key={index} style={{ aspectRatio: "9/16", position: "relative", overflow: "hidden" }}>
              <div className="project-img-wrapper" style={{ width: "100%", height: "100%" }}>
                <Image src={img} alt={`${artist.name} work ${index + 1}`} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "cover" }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="project-details">
        <Copy animateOnScroll={true}>
          <div className="details">
            <p>Photography</p>
            <h3>Godna Studio</h3>
          </div>

          <div className="details">
            <p>Direction</p>
            <h3>{artist.name}</h3>
          </div>
        </Copy>
      </section>

      <section className="next-project" onClick={() => navigateWithTransition(`/sample-project?id=${nextArtist.id}`)} style={{ cursor: "pointer" }}>
        <Copy animateOnScroll={true}>
          <p style={{ marginBottom: "1rem" }}>Next Artist</p>
          <h2>View</h2>
        </Copy>

        <div className="next-project-img">
          <div className="next-project-img-wrapper">
            <Image src={nextArtist.bannerImg} alt={nextArtist.name} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
        </div>

        <Copy animateOnScroll={true}>
          <h3>{nextArtist.name}</h3>
        </Copy>
      </section>

      <Footer />
    </div>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProjectContent />
    </Suspense>
  );
};

export default Page;
