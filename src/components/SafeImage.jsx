import { useState } from "react";

export default function SafeImage({ src, fallback, alt }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(fallback)}
      style={{
        width: "100%",
        height: "200px",
        objectFit: "cover",
      }}
    />
  );
}
