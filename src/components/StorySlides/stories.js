import { artists } from "@/data/artists";

export const stories = artists.map((artist) => ({
  profileImg: artist.profileImg,
  profileName: artist.name,
  title: artist.title,
  linkLabel: "View Portfolio",
  linkSrc: `/sample-project?id=${artist.id}`,
  storyImages: [
    artist.sliderImg,
    artist.gallery[0],
    artist.gallery[1]
  ],
}));
