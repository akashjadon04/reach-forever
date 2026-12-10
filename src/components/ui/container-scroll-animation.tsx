"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "motion/react";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    return isMobile ? [0.82, 0.96] : [1.03, 1];
  };

  const rotate = useTransform(scrollYProgress, [0, 0.85], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.85], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 0.85], [0, -64]);

  return (
    <div
      className="flex items-start justify-center relative pt-28 pb-6 sm:pt-24 md:pb-12 px-3 md:px-10"
      ref={containerRef}
    >
      <div
        className="py-2 md:py-4 w-full relative"
        style={{
          perspective: "1100px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }: any) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="div max-w-5xl mx-auto text-center"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 30px 70px -15px rgba(29,29,31,0.16), 0 10px 30px -10px rgba(109,40,217,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
      className="max-w-6xl mt-5 md:mt-7 mx-auto w-full border border-[#d2d2d7] p-2 md:p-3.5 bg-[#f5f5f7] rounded-[28px] md:rounded-[34px] shadow-2xl"
    >
      <div className="w-full overflow-hidden rounded-2xl bg-white md:rounded-[22px] border border-black/5">
        {children}
      </div>
    </motion.div>
  );
};
