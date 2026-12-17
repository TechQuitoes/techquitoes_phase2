import React, { useEffect, useRef, useState } from "react";

const RevealSection = ({
  id,
  ariaLabelledby,
  ariaLabel,
  className = "",
  children,
}) => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={ariaLabelledby}
      aria-label={ariaLabel}
      className={`reveal-section scroll-mt-16 sm:scroll-mt-[72px] ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </section>
  );
};

export default RevealSection;
