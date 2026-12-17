import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const asset = (name) => ({ backgroundImage: `url(/assets/hero/${name})` });

const LAYER =
  "absolute inset-y-0 -inset-x-[2%] bg-no-repeat bg-cover bg-[position:60%_bottom] max-md:bg-[position:82%_bottom]";

const ParallaxBackground = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
  stiffness: 100,
  damping: 30,
  mass: 0.8,
});
  const to = (value) => ["0%", reduce ? "0%" : value];
  const planetsY = useTransform(progress, [0, 0.5], to("6%"));
  const farY = useTransform(progress, [0, 0.5], to("4%"));
  const midY = useTransform(progress, [0, 0.5], to("2%"));

  const loop = (animate, duration, extra = {}) =>
  reduce
    ? {}
    : {
        animate,
        transition: {
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          ...extra,
        },
      };

  const layer = (name, distance, duration, y) => (
    <motion.div
      className={LAYER}
      style={{ ...asset(`${name}.webp`), ...(y && { y }) }}
      {...(distance
        ? loop({ x: [`-${distance}%`, `${distance}%`] }, duration, {
            repeatType: "mirror",
          })
        : {})}
    />
  );

  const mist = (position, duration) => (
    <motion.div
      className={`absolute left-0 h-full w-[200%] bg-repeat-x opacity-40 ${position}`}
      style={{ ...asset("mist.svg"), backgroundSize: "50% 100%" }}
      {...loop({ x: ["0%", "-50%"] }, duration, { ease: "linear" })}
    />
  );

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-screen overflow-hidden pointer-events-none -z-10 bg-primary"
    >
      <div className="hero-scenery absolute inset-0">
      {layer("sky")}

      {["stars-a.svg", "stars-b.svg"].map((name, i) => (
        <motion.div
          key={name}
          className="absolute inset-0 bg-cover [mask-image:linear-gradient(to_bottom,black_25%,transparent_40%)]"
          style={{ ...asset(name), opacity: 0.4 }}
          {...loop({ opacity: [0.1, 0.7, 0.1] }, 7 + i * 4, { delay: i * 3 })}
        />
      ))}

      {!reduce && (
        <div className="absolute top-[12%] left-[62%] -rotate-[38deg]">
          <motion.div
            className="h-px w-28 bg-gradient-to-r from-lavender to-transparent"
            initial={{ opacity: 0 }}
            animate={{ x: [0, -220], opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 12 }}
          />
        </div>
      )}

      {layer("planets", 0, 0, planetsY)}
      {layer("clouds", 1.2, 65, planetsY)}
      {layer("mountains-far", 0.2, 80, farY)}
      {mist("top-[6%]", 150)}
      {layer("mountains-mid", 0.4, 55, midY)}
      {mist("top-[14%]", 100)}
      {layer("mountains-near", 0.6, 40)}

      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/20 via-40% to-transparent max-md:bg-gradient-to-b" />
      <div className="absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-primary to-transparent" />
    </div>
  );
};

export default ParallaxBackground;
