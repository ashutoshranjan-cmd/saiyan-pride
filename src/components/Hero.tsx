import { motion } from 'framer-motion';
import gokuTransparent from '@/assets/goku-transparent.png';
import dragonBallsTransparent from '@/assets/dragon-balls-transparent.png';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const handleScrollTracker = ()=>{
    const element = document.getElementById('dragonball-tracker');
    if(element)
        element.scrollIntoView({behavior:'smooth'})
  }
  const handleScrollCharacter = ()=>{
    const element = document.getElementById('characters');
    if(element)
        element.scrollIntoView({behavior:'smooth'})

  }
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div className="absolute inset-0 bg-gradient-space">
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-ki-energy rounded-full opacity-60"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-6"
            >
              <h1 className="text-6xl lg:text-8xl font-dbz font-black mb-4 tracking-wider">
                <span className="text-primary drop-shadow-lg">DRAGON BALL Z</span>
              </h1>
              <div className="text-2xl lg:text-3xl font-bebas font-medium text-primary-glow">
                悟 - The Ultimate Power
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xl text-muted-foreground mb-8 max-w-2xl"
            >
              Enter the legendary world of Dragon Ball Z. Discover the epic saga of Goku and his friends as they defend Earth from the most powerful enemies in the universe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button 
                size="lg" 
                className="bg-gradient-ki hover:shadow-energy transition-all duration-300 text-lg px-8 py-4 power-up"
                onClick = {handleScrollCharacter}
              >
                Explore Characters
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-ki-energy text-ki-energy hover:bg-ki-energy hover:text-background transition-all duration-300 text-lg px-8 py-4"
                onClick={handleScrollTracker}
              >
                Dragon Ball Tracker
              </Button>
            </motion.div>
          </motion.div>

          {/* Goku Image */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <motion.img
                src={gokuTransparent}
                alt="Goku - The legendary Super Saiyan"
                className="w-full max-w-lg h-auto object-contain filter drop-shadow-2xl"
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Ki aura effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-saiyan opacity-20 rounded-full blur-3xl -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Floating Dragon Balls */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute top-20 right-10 lg:right-20"
        >
          <motion.img
            src={dragonBallsTransparent}
            alt="Dragon Balls"
            className="w-32 lg:w-48 h-auto object-contain opacity-80"
            animate={{ 
              rotate: [0, 360],
              y: [0, -10, 0],
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-ki-energy text-center"
        >
          <div className="text-sm mb-2">Scroll to explore</div>
          <div className="w-6 h-10 border-2 border-ki-energy rounded-full mx-auto flex justify-center">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-ki-energy rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;