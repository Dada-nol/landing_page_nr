import React from "react";

function RadialImg({
  activeIndex,
  setActiveIndex,
  isTransitioning,
  setIsTransitioning,
}) {
  const images = [
    "/719179.png",
    "/740275.png",
    "/765121.png",
    "/1065654.png",
    "/1054066.jpg",
    "/1042143.jpg",
    "/img7.png",
    "/img8.jpg",
  ];
  return (
    <section
      className={`radial
    ${isTransitioning ? "transitioning" : ""}
    ${activeIndex !== null ? "fullscreen" : ""}
  `}
    >
      {images.map((src, i) => (
        <div
          key={i}
          className={`slice slice-${i} ${activeIndex === i ? "active" : ""}`}
          style={{ "--i": i }}
          onClick={() => {
            setIsTransitioning(true);

            setTimeout(() => {
              setActiveIndex(i);
              setIsTransitioning(false);
            }, 600);
          }}
        >
          <img src={src} alt="" />
        </div>
      ))}
      <div
        className="center-circle"
        onMouseEnter={() => setActiveIndex(null)}
      />
      <div className="second-circle" />
    </section>
  );
}

export default RadialImg;
