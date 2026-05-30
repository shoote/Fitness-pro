import heroImage from "../assets/hero.png";
import { motion } from "framer-motion";


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delays each child animation by 0.2s
    },
  },
};

const itemVarients = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const Hero = () => {
  return (
    <section className="dark:bg-neutral-800 dark:text-white">
      <div className="container mx-auto flex flex-col-reverse md:flex-row justify-between items-center px-20 py-12 min-h-[650px] gap-5">
        {/* Left content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-lg"
        >
          <motion.p
            variants={itemVarients}
            className="text-sm uppercase font-semibold tracking-wide text-neutral-500 dark:text-neutral-400"
          >
            Work Smarter, Achieve More
          </motion.p>
          <motion.h1
          variants={itemVarients}
          className="text-5xl font-bold leading-tight mt-4 ">
            Simple fitness experience for everyone.
          </motion.h1>
          <motion.p
          variants={itemVarients}
          className="mt-6 text-gray-600 dark:text-gray-300 text-sm">
            Track your workouts, get better results, and be the best version of
            you. Less thinking, more lifting
          </motion.p>
          <motion.div 
          variants={itemVarients}
          className="flex gap-8 mt-8">
            <button className="text-white px-6 py-3 rounded-full border border-gray-300 dark:border-neutral-600 bg-orange-400 hover:bg-orange-500 dark:hover:bg-orange-500">
              Get Started
            </button>
            <button className="px-6 py-3 rounded-full border border-gray-300 dark:border-neutral-600 hover:bg-gray-100 dark:hover:bg-neutral-900">
              View Pricing
            </button>
          </motion.div>
        </motion.div>
        {/* Righ t content */}
        <motion.div 
        variants={itemVarients}
        initial="hidden"
        animate="visible"
        transition={{delay: 0.8}}
        className="mt-12 md:mt-0 w-full flex justify-center">
          <img
            src={heroImage}
            alt=""
            className="w-[550px] lg:translate-x-14 drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
