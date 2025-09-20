import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import dragonBallsImage from '../assets/dragonball.png';

interface Saga {
  id: number;
  title: string;
  description: string;
  episodes: string;
  mainVillain: string;
  keyEvents: string[];
  color: string;
}

const sagas: Saga[] = [
  {
    id: 1,
    title: "Saiyan Saga",
    description: "The arrival of Raditz reveals Goku's true origin as a Saiyan warrior. When Vegeta and Nappa arrive on Earth, the Z fighters face their greatest challenge yet.",
    episodes: "Episodes 1-35",
    mainVillain: "Vegeta",
    keyEvents: [
      "Raditz reveals Goku's Saiyan heritage",
      "Goku's sacrifice to defeat Raditz",
      "Training with King Kai",
      "Vegeta and Nappa invade Earth",
      "Epic battle on Earth"
    ],
    color: "primary"
  },
  {
    id: 2,
    title: "Namek Saga",
    description: "The search for the Dragon Balls on planet Namek leads to an encounter with the galactic tyrant Frieza, resulting in legendary transformations and epic battles.",
    episodes: "Episodes 36-107",
    mainVillain: "Frieza",
    keyEvents: [
      "Journey to planet Namek",
      "Meeting the Ginyu Force",
      "Frieza's multiple transformations",
      "Goku becomes Super Saiyan",
      "Namek's destruction"
    ],
    color: "accent"
  },
  {
    id: 3,
    title: "Android Saga",
    description: "Future Trunks warns of androids that will destroy Earth. The emergence of Dr. Gero's creations and the perfect being Cell threatens all life.",
    episodes: "Episodes 108-165",
    mainVillain: "Cell",
    keyEvents: [
      "Future Trunks' arrival",
      "Android 19 and 20 appear",
      "Android 17 and 18 awaken",
      "Cell's evolution forms",
      "Cell Games tournament"
    ],
    color: "secondary"
  },
  {
    id: 4,
    title: "Majin Buu Saga",
    description: "The ancient evil Majin Buu is resurrected, forcing new levels of power including fusion techniques and ultimate transformations to save the universe.",
    episodes: "Episodes 166-291",
    mainVillain: "Majin Buu",
    keyEvents: [
      "World Tournament begins",
      "Majin Buu's resurrection",
      "Gohan's Ultimate power",
      "Fusion techniques introduced",
      "Final battle for the universe"
    ],
    color: "destructive"
  }
];

const Story = () => {
  return (
    <section className="py-20 px-4" id="story">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-dbz font-bold mb-4 tracking-wider">
            <span className="text-primary drop-shadow-lg">EPIC</span>{' '}
            <span className="text-primary drop-shadow-lg">SAGA</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Follow the legendary journey of Goku and his friends as they face increasingly powerful enemies
            and push beyond their limits to protect Earth and the universe.
          </p>
        </motion.div>

        {/* Dragon Balls Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mb-16"
        >
          <div className="max-w-4xl mx-auto relative">
            <img
              src={dragonBallsImage}
              alt="Seven Dragon Balls"
              className="w-full h-68 object-cover rounded-2xl filter brightness-110"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent rounded-2xl" />
          <div className="absolute left-6 right-6 text-center">
            <p className="text-muted-foreground ">
              Seven mystical orbs that when gathered together can summon the eternal dragon Shenron,
              who will grant any wish within his power.
            </p>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative top-10">
          {/* Timeline Line */}
          <div className="absolute left-1/2  transform -translate-x-1/2 w-1 bg-gradient-to-b from-ki-energy via-primary to-destructive h-full rounded-full hidden lg:block" />

          <div className="space-y-12 ">
            {sagas.map((saga, index) => (
              <motion.div
                key={saga.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                  }`}
              >
                {/* Timeline Dot */}
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-ki rounded-full glow-energy z-10 border-4 border-background" />

                {/* Content Card */}
                <div className="flex-1 max-w-2xl">
                  <Card className={`bg-card/80 backdrop-blur-sm border-2 border-${saga.color}/30 hover:border-${saga.color}/60 transition-all duration-500 group`}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className={`text-2xl font-orbitron font-bold text-${saga.color} glow-ki`}>
                          {saga.title}
                        </span>
                        <span className="text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                          {saga.episodes}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {saga.description}
                      </p>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2 text-foreground">Main Villain:</h4>
                          <div className={`inline-block px-3 py-1 rounded-full bg-${saga.color}/20 text-${saga.color} font-semibold`}>
                            {saga.mainVillain}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 text-foreground">Key Events:</h4>
                          <ul className="space-y-1">
                            {saga.keyEvents.slice(0, 3).map((event, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start">
                                <span className={`text-${saga.color} mr-2 font-bold`}>•</span>
                                {event}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Power Level Indicator */}
                      <div className="pt-4 border-t border-border/50">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Saga Intensity</span>
                          <span>{75 + index * 5}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <motion.div
                            className={`h-2 bg-gradient-to-r from-${saga.color} to-${saga.color}/70 rounded-full`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${75 + index * 5}%` }}
                            transition={{ duration: 1, delay: index * 0.3 }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="energy-border rounded-lg p-8 bg-gradient-space/50 backdrop-blur-sm max-w-3xl mx-auto">
            <motion.div
              className="text-6xl mb-4"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              🐉
            </motion.div>
            <h3 className="text-3xl font-bebas font-bold text-primary mb-4 tracking-wide">
              The Adventure Continues
            </h3>
            <p className="text-muted-foreground">
              Each saga builds upon the last, creating an epic tale of friendship, determination,
              and the constant pursuit of strength. The Dragon Ball Z legacy continues to inspire
              generations of fans worldwide.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;