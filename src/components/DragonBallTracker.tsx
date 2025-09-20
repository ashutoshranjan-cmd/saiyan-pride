import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import dragonRadar from '@/assets/dragon-radar.jpg';
import { Button } from '@/components/ui/button';

interface DragonBall {
  id: number;
  stars: number;
  x: number;
  y: number;
  found: boolean;
}

const DragonBallTracker = () => {
  const [dragonBalls, setDragonBalls] = useState<DragonBall[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [foundCount, setFoundCount] = useState(0);

  useEffect(() => {
    // Initialize dragon balls with random positions
    const balls = Array.from({ length: 7 }, (_, i) => ({
      // id: i + 1,
      // stars: i + 1,
      x: Math.random() * 80 + 10, // 10-90% to keep within bounds
      y: Math.random() * 80 + 10,
      found: false,
    }));
    setDragonBalls(balls);
  }, []);

  const startScan = () => {
    setIsScanning(true);
    
    // Simulate finding dragon balls one by one
    dragonBalls.forEach((ball, index) => {
      if (!ball.found) {
        setTimeout(() => {
          setDragonBalls(prev => 
            prev.map(b => 
              b.id === ball.id ? { ...b, found: true } : b
            )
          );
          setFoundCount(prev => prev + 1);
        }, (index + 1) * 1500);
      }
    });

    setTimeout(() => {
      setIsScanning(false);
    }, 12000);
  };

  const resetTracker = () => {
    setDragonBalls(prev => prev.map(ball => ({ ...ball, found: false })));
    setFoundCount(0);
    setIsScanning(false);
  };

  return (
    <section className="py-20 px-4" id='dragonball-tracker'>
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-dbz font-bold mb-4 tracking-wider">
            <span className="text-primary drop-shadow-lg">DRAGON BALL</span>{' '}
            <span className="text-primary drop-shadow-lg">TRACKER</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Use the legendary Dragon Radar to locate all seven Dragon Balls scattered across the Earth. 
            Once collected, they can grant any wish!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Radar Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto"
          >
            <div className="relative w-96 h-96 mx-auto">
              {/* Radar Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-scouter/20 to-scouter/5 rounded-full border-4 border-scouter glow-ki">
                {/* Radar Grid */}
                <div className="absolute inset-4 border border-scouter/30 rounded-full" />
                <div className="absolute inset-8 border border-scouter/20 rounded-full" />
                <div className="absolute inset-12 border border-scouter/10 rounded-full" />
                
                {/* Center Cross */}
                <div className="absolute top-1/2 left-4 right-4 h-px bg-scouter/30" />
                <div className="absolute left-1/2 top-4 bottom-4 w-px bg-scouter/30" />
              </div>

              {/* Scanning Wave */}
              {isScanning && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 270deg, rgba(34, 197, 94, 0.6) 360deg)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              )}

              {/* Dragon Balls */}
              {dragonBalls.map((ball) => (
                <motion.div
                  key={ball.id}
                  className={`absolute w-6 h-6 rounded-full transform -translate-x-1/2 -translate-y-1/2 ${
                    ball.found ? 'dragon-ball' : 'bg-gray-500'
                  }`}
                  style={{
                    left: `${ball.x}%`,
                    top: `${ball.y}%`,
                  }}
                  initial={{ scale: 0 }}
                  animate={{ 
                    scale: ball.found ? [0, 1.5, 1] : 1,
                    opacity: ball.found ? 1 : 0.3
                  }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ scale: 1.2 }}
                >
                  {ball.found && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center text-dragon-star text-xs font-bold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      {Array.from({ length: ball.stars }, (_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </motion.div>
                  )}
                  
                  {/* Pulse effect for found balls */}
                  {ball.found && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-dragon-ball"
                      animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              ))}

              {/* Center Indicator */}
              <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2 glow-energy" />
            </div>
          </motion.div>

          {/* Controls and Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="energy-border rounded-lg p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-bebas font-bold text-primary mb-4 tracking-wide">
                Radar Status
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Dragon Balls Found:</span>
                  <span className="text-2xl font-bold text-saiyan">{foundCount}/7</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Scanner Status:</span>
                  <span className={`font-semibold ${isScanning ? 'text-scouter' : 'text-muted-foreground'}`}>
                    {isScanning ? 'SCANNING...' : 'READY'}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <motion.div
                    className="h-2 bg-gradient-ki rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(foundCount / 7) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={startScan}
                disabled={isScanning || foundCount === 7}
                className="bg-gradient-ki hover:shadow-energy transition-all duration-300 flex-1 power-up"
              >
                {isScanning ? 'Scanning...' : foundCount === 7 ? 'All Found!' : 'Start Scan'}
              </Button>
              <Button
                onClick={resetTracker}
                variant="outline"
                className="border-ki-energy text-ki-energy hover:bg-ki-energy hover:text-background transition-all duration-300"
              >
                Reset
              </Button>
            </div>

            {foundCount === 7 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="energy-border rounded-lg p-6 bg-gradient-ki/10 text-center"
              >
                <div className="text-3xl font-bebas font-bold text-primary mb-2 tracking-wide">
                  🐉 SHENRON SUMMONED! 🐉
                </div>
                <p className="text-ki-energy">
                  "Now, speak your wish... I will grant you any wish within my power!"
                </p>
              </motion.div>
            )}

            <div className="bg-card/30 rounded-lg p-4">
              <h4 className="font-semibold text-ki mb-2">How to Use:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Click "Start Scan" to activate the Dragon Radar</li>
                <li>• Watch as Dragon Balls are detected one by one</li>
                <li>• Each ball shows its star count when found</li>
                <li>• Collect all 7 to summon the eternal dragon!</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DragonBallTracker;