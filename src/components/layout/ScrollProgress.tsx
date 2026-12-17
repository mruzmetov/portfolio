import { motion, useScroll, useSpring } from 'framer-motion';

/** Sahifa tepasidagi ingichka chiziq: qancha o'qilganini ko'rsatadi (bezak, ekran o'quvchidan yashirin) */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX }} />;
}
