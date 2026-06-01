import Spline from "@splinetool/react-spline";
import {
  ArrowUpRight,
  Boxes,
  Camera,
  CircleDot,
  Cuboid,
  Download,
  Layers3,
  MousePointer2,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 34, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const work = [
  {
    title: "Kinetic Product Loops",
    type: "CGI Direction",
    stat: "48fps",
    icon: Cuboid,
  },
  {
    title: "Interactive Brand Worlds",
    type: "Spline + WebGL",
    stat: "3D UI",
    icon: Boxes,
  },
  {
    title: "Motion Identity Systems",
    type: "Realtime Animation",
    stat: "Live",
    icon: Layers3,
  },
];

const services = [
  "3D launch visuals",
  "Animated landing pages",
  "Realtime creator portfolios",
  "Interactive product scenes",
  "Motion systems",
  "Scroll-driven storytelling",
];

const motionReels = [
  {
    title: "Mechanism loop",
    src: "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  },
  {
    title: "Wave study",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Plane_Wave_3D_Animation_300x216_255Colors.gif",
  },
  {
    title: "Field preview",
    src: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Spherical_Wave.gif",
  },
];

function App() {
  const [loading, setLoading] = useState(true);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 24 });
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.55], [0, -180]);
  const splineScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.18]);
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        id: index,
        left: `${(index * 19) % 100}%`,
        top: `${(index * 31) % 100}%`,
        delay: index * 0.18,
        size: 5 + (index % 4) * 2,
      })),
    [],
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-forest text-flax selection:bg-flax selection:text-forest">
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 origin-left bg-flax"
        style={{ scaleX: progressScale }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-40 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-flax/30 bg-flax/10 blur-sm md:block"
        style={{ x: springX, y: springY }}
      />

      {loading && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-forest"
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="relative grid h-44 w-44 place-items-center rounded-full border border-flax/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          >
            <motion.div className="absolute h-28 w-28 rounded-full border border-moss/70 animate-pulseRing" />
            <span className="text-sm uppercase tracking-[0.42em] text-flax">
              Davey
            </span>
          </motion.div>
        </motion.div>
      )}

      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(197,192,134,0.18),transparent_27%),radial-gradient(circle_at_80%_4%,rgba(121,134,109,0.25),transparent_32%),linear-gradient(135deg,#1D291C_0%,#1D291C_38%,#79866D_160%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(197,192,134,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(197,192,134,0.22)_1px,transparent_1px)] [background-size:58px_58px]" />
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full bg-flax/35"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{ y: [-18, 18, -18], opacity: [0.18, 0.62, 0.18] }}
            transition={{
              duration: 5 + (particle.id % 4),
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <header className="fixed left-0 right-0 top-0 z-30 px-4 py-4 sm:px-6 lg:px-10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-flax/20 bg-forest/70 px-4 py-3 text-sm text-flax shadow-glow backdrop-blur-xl">
          <a href="#top" className="font-semibold uppercase tracking-[0.24em]">
            Davey
          </a>
          <div className="hidden items-center gap-6 text-flax/75 md:flex">
            <a className="transition hover:text-flax" href="#work">
              Work
            </a>
            <a className="transition hover:text-flax" href="#craft">
              Craft
            </a>
            <a className="transition hover:text-flax" href="#contact">
              Contact
            </a>
          </div>
          <a
            className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-flax/25 bg-flax text-forest transition hover:scale-105 hover:bg-moss"
            href="#contact"
            aria-label="Start a project"
          >
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </nav>
      </header>

      <main id="top" className="relative z-10">
        <section className="relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-10">
          <motion.div
            className="pointer-events-auto absolute inset-x-0 top-16 z-0 mx-auto h-[72vh] max-h-[760px] min-h-[480px] w-full max-w-6xl md:top-20"
            style={{ y: heroY, scale: splineScale }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 0.95, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.7 }}
          >
            <div className="absolute inset-0 rounded-[999px] bg-[radial-gradient(circle,rgba(197,192,134,0.18),rgba(121,134,109,0.12)_38%,transparent_66%)] blur-3xl" />
            <Spline
              scene="https://prod.spline.design/daJw1LxMxyFMLxZC/scene.splinecode"
              className="relative h-full w-full mix-blend-screen saturate-[0.88]"
            />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(29,41,28,0.08)_38%,rgba(29,41,28,0.86)_78%)]" />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.8, delay: 1.1 }}
              className="max-w-3xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-flax/20 bg-forest/55 px-4 py-2 text-xs uppercase tracking-[0.28em] text-flax/80 backdrop-blur">
                <Sparkles className="h-4 w-4" />
                3D Creator Portfolio
              </div>
              <h1 className="text-balance text-6xl font-black uppercase leading-[0.86] tracking-normal text-flax sm:text-7xl lg:text-8xl">
                Davey
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-flax/78 sm:text-xl">
                Animated 3D worlds, cinematic product motion, and interactive web
                experiences that feel alive from the first hover to the final
                scroll.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-flax px-6 py-3 font-semibold text-forest transition hover:-translate-y-1 hover:bg-moss"
                >
                  <Play className="h-4 w-4 fill-forest" />
                  View work
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-flax/25 bg-forest/50 px-6 py-3 font-semibold text-flax backdrop-blur transition hover:-translate-y-1 hover:border-flax hover:bg-moss/25"
                >
                  <Download className="h-4 w-4" />
                  Start project
                </a>
              </div>
            </motion.div>

            <motion.div
              className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.12, delayChildren: 1.25 } },
              }}
            >
              {[
                ["31", "motion loops shipped"],
                ["4K", "hero renders"],
                ["0.8s", "interactive response"],
              ].map(([number, label]) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  whileHover={{ y: -8, rotateX: 8, rotateY: -8 }}
                  className="group rounded-lg border border-flax/18 bg-forest/58 p-5 shadow-glow backdrop-blur-xl [transform-style:preserve-3d]"
                >
                  <p className="text-4xl font-black text-flax">{number}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-flax/62">
                    {label}
                  </p>
                  <div className="mt-4 h-px overflow-hidden bg-flax/15">
                    <span className="block h-full w-1/2 animate-scan bg-flax/70" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
            {motionReels.map((reel, index) => (
              <motion.figure
                key={reel.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative h-44 overflow-hidden rounded-lg border border-flax/16 bg-forest/60 shadow-glow"
              >
                <img
                  src={reel.src}
                  alt=""
                  className="h-full w-full object-cover opacity-60 mix-blend-luminosity grayscale transition duration-500 group-hover:scale-110 group-hover:opacity-85"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(29,41,28,0.76),rgba(121,134,109,0.32),rgba(197,192,134,0.16))]" />
                <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-sm uppercase tracking-[0.2em] text-flax">
                  {reel.title}
                  <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        <section id="work" className="px-4 py-20 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Selected worlds"
              title="Built to move, react, and stay memorable."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {work.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.65, delay: index * 0.12 }}
                    whileHover={{ y: -12, rotateX: 7, rotateY: index - 1 }}
                    className="group relative min-h-80 overflow-hidden rounded-lg border border-flax/18 bg-moss/14 p-6 shadow-glow backdrop-blur [perspective:900px]"
                  >
                    <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                      <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-flax/12 blur-3xl" />
                      <div className="absolute bottom-0 left-0 h-24 w-full bg-[linear-gradient(90deg,transparent,rgba(197,192,134,0.16),transparent)]" />
                    </div>
                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <motion.div
                          className="grid h-14 w-14 place-items-center rounded-lg border border-flax/20 bg-forest/70"
                          animate={{ rotate: [0, 4, -4, 0] }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: index * 0.4,
                          }}
                        >
                          <Icon className="h-7 w-7" />
                        </motion.div>
                        <span className="rounded-full border border-flax/20 px-3 py-1 text-xs text-flax/70">
                          {item.stat}
                        </span>
                      </div>
                      <div>
                        <p className="mb-3 text-sm uppercase tracking-[0.25em] text-flax/58">
                          {item.type}
                        </p>
                        <h3 className="text-2xl font-bold leading-tight text-flax">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="craft" className="px-4 py-20 sm:px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="Craft system"
              title="Every section carries motion, depth, and touch response."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: index % 2 ? 28 : -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  whileHover={{ scale: 1.025 }}
                  className="group flex items-center gap-4 rounded-lg border border-flax/16 bg-forest/55 p-4 backdrop-blur"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flax text-forest transition group-hover:bg-moss">
                    <CircleDot className="h-5 w-5" />
                  </span>
                  <span className="font-semibold text-flax/88">{service}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 pb-10 pt-20 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 38 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-7xl overflow-hidden rounded-lg border border-flax/20 bg-moss/18 p-6 shadow-glow backdrop-blur-xl sm:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <div>
                <p className="mb-4 inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-flax/65">
                  <MousePointer2 className="h-4 w-4" />
                  Let it orbit
                </p>
                <h2 className="max-w-3xl text-4xl font-black uppercase leading-none text-flax sm:text-6xl">
                  Ready to build a website that behaves like a 3D showreel?
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href="mailto:adebiodundavid@gmail.com"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-flax px-6 py-4 font-bold text-forest transition hover:-translate-y-1 hover:bg-moss"
                >
                  <Zap className="h-5 w-5" />
                  adebiodundavid@gmail.com
                </a>
                <a
                  href="#top"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-flax/25 px-6 py-4 font-bold text-flax transition hover:-translate-y-1 hover:bg-forest/50"
                >
                  <Camera className="h-5 w-5" />
                  Replay intro
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl"
    >
      <p className="mb-4 text-sm uppercase tracking-[0.34em] text-flax/58">
        {eyebrow}
      </p>
      <h2 className="text-4xl font-black uppercase leading-[0.95] text-flax sm:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
}

export default App;
