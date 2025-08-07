// src/Pages/CampusDetails.jsx
import React from "react";

const campusImages = [
  {
    src: "https://th-i.thgim.com/public/incoming/nzmgl0/article68021757.ece/alternates/FREE_1200/IMG_IIT_Kharagpur_2_1_JQCIJEJV.jpg",
    alt: "Campus 1",
  },
  {
    src: "https://www.iitkgpfoundation.org/images/vault/3469.jpg",
    alt: "Campus 2",
  },
  {
    src: "https://etvbharatimages.akamaized.net/etvbharat/prod-images/22-07-2025/1200-675-24642924-thumbnail-16x9-iit-aspera.jpg",
    alt: "Campus 3",
  },
  {
    src: "https://generic.wordpress.soton.ac.uk/webscience/wp-content/uploads/sites/117/2019/04/madras.jpg",
    alt: "Campus 4",
  },
  {
    src: "https://www.sikshapedia.com/public/data/colleges/iit-madras-chennai-tamil-nadu/lpk7G2OCJE.webp",
    alt: "Campus 5",
  },
  // Add more images as needed
];

const CampusDetails = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>More Campus Photos</h1>
      <p>Explore more about our beautiful campus here.</p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        {campusImages.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            width="300"
            height="200"
            style={{ objectFit: "cover", borderRadius: "8px" }}
          />
        ))}
      </div>
    </div>
  );
};

export default CampusDetails;
