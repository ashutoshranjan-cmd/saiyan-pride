import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import gokuImage from '@/assets/goku-transparent.png';
import vegetaImage from '@/assets/vegeta.jpg';
import piccoloImage from '@/assets/piccolo.jpg';
import gohanImage from '@/assets/gohan-real.png';
import trunksImage from '@/assets/trunks.png';
import krillinImage from '@/assets/krillin.png';
import gotenImage from '@/assets/goten.png';
import android18Image from '@/assets/android18.png';

interface Character {
  id: number;
  name: string;
  race: string;
  powerLevel: string;
  signature: string;
  description: string;
  abilities: string[];
  image: string;
  kanji: string;
  color: string;
}

const characters: Character[] = [
  {
    id: 1,
    name: "Son Goku",
    race: "Saiyan",
    powerLevel: "Over 9000+",
    signature: "Kamehameha",
    description: "The legendary Super Saiyan warrior from Earth. Pure-hearted and always seeking to become stronger, Goku is the defender of Earth and the universe.",
    abilities: ["Instant Transmission", "Ultra Instinct", "Kamehameha", "Super Saiyan Transformations"],
    image: gokuImage,
    kanji: "悟",
    color: "primary"
  },
  {
    id: 2,
    name: "Vegeta",
    race: "Saiyan",
    powerLevel: "Over 8000+",
    signature: "Galick Gun",
    description: "The Prince of all Saiyans. Initially Goku's rival, Vegeta has become one of Earth's greatest protectors while maintaining his Saiyan pride.",
    abilities: ["Final Flash", "Big Bang Attack", "Super Saiyan Blue", "Ultra Ego"],
    image: vegetaImage,
    kanji: "王",
    color: "secondary"
  },
  {
    id: 3,
    name: "Piccolo",
    race: "Namekian",
    powerLevel: "Over 5000+",
    signature: "Special Beam Cannon",
    description: "The wise and powerful Namekian warrior. Once Goku's enemy, he became his ally and Gohan's mentor, showing incredible wisdom and strength.",
    abilities: ["Regeneration", "Stretchy Arms", "Giant Form", "Dragon Clan Magic"],
    image: piccoloImage,
    kanji: "魔",
    color: "scouter"
  },
  {
    id: 4,
    name: "Son Gohan",
    race: "Half-Saiyan",
    powerLevel: "Over 7000+",
    signature: "Masenko",
    description: "Goku's eldest son with incredible hidden power. A scholar by nature but a fierce warrior when needed, Gohan has saved the world multiple times.",
    abilities: ["Ultimate Form", "Great Ape", "Kamehameha", "Scholar's Intellect"],
    image: gohanImage,
    kanji: "飯",
    color: "accent"
  },
  {
    id: 5,
    name: "Trunks",
    race: "Half-Saiyan",
    powerLevel: "Over 6000+",
    signature: "Burning Attack",
    description: "The time-traveling warrior from a dystopian future. Son of Vegeta and Bulma, Trunks combines Saiyan power with tactical brilliance.",
    abilities: ["Time Travel", "Super Saiyan", "Sword Mastery", "Future Sight"],
    image: trunksImage,
    kanji: "剣",
    color: "secondary"
  },
  {
    id: 6,
    name: "Krillin",
    race: "Human",
    powerLevel: "Over 3000+",
    signature: "Destructo Disc",
    description: "Goku's best friend and Earth's strongest human. Despite being outmatched by Saiyans, his courage and loyalty make him invaluable in battle.",
    abilities: ["Destructo Disc", "Solar Flare", "Kamehameha", "Enhanced Speed"],
    image: krillinImage,
    kanji: "亀",
    color: "primary"
  },
  {
    id: 7,
    name: "Son Goten",
    race: "Half-Saiyan",
    powerLevel: "Over 4000+",
    signature: "Kamehameha",
    description: "Goku's youngest son with natural Super Saiyan abilities. Despite his young age, Goten possesses incredible power and fighting instincts.",
    abilities: ["Super Saiyan", "Fusion Dance", "Kamehameha", "Flight"],
    image: gotenImage,
    kanji: "天",
    color: "accent"
  },
  {
    id: 8,
    name: "Android 18",
    race: "Android",
    powerLevel: "Over 5500+",
    signature: "Energy Blasts",
    description: "One of Dr. Gero's androids turned hero. Married to Krillin, she's a fierce fighter with unlimited energy and incredible strength.",
    abilities: ["Unlimited Energy", "Super Strength", "Energy Barrier", "Flight"],
    image: android18Image,
    kanji: "機",
    color: "secondary"
  }
];

const CharacterSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const charactersPerView = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + charactersPerView >= characters.length ? 0 : prev + charactersPerView
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, characters.length - charactersPerView) : Math.max(0, prev - charactersPerView)
    );
  };

  const visibleCharacters = characters.slice(currentIndex, currentIndex + charactersPerView);

  return (
    <section className="py-20 px-4" id="characters">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-dbz font-bold mb-4 tracking-wider">
            <span className="text-primary drop-shadow-lg">LEGENDARY</span>{' '}
            <span className="text-primary drop-shadow-lg">WARRIORS</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the most powerful fighters in the Dragon Ball Z universe. Each warrior brings unique abilities and incredible power to defend Earth and beyond.
          </p>
        </motion.div>

        {/* Slider Controls */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <Button
            onClick={prevSlide}
            variant="outline"
            size="icon"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            disabled={currentIndex === 0}
          >
            <ChevronLeft size={20} />
          </Button>
          
          <div className="text-muted-foreground">
            {Math.floor(currentIndex / charactersPerView) + 1} / {Math.ceil(characters.length / charactersPerView)}
          </div>
          
          <Button
            onClick={nextSlide}
            variant="outline"
            size="icon"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            disabled={currentIndex + charactersPerView >= characters.length}
          >
            <ChevronRight size={20} />
          </Button>
        </div>

        {/* Character Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 min-h-[600px]">
          {visibleCharacters.map((character, index) => (
            <motion.div
              key={character.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full bg-card/80 backdrop-blur-sm border-2 border-border hover:border-primary/50 transition-all duration-500 overflow-hidden relative">
                {/* Kanji Background */}
                <div className={`absolute top-4 right-4 text-6xl font-orbitron opacity-10 text-${character.color} pointer-events-none`}>
                  {character.kanji}
                </div>

                <CardHeader className="relative z-10">
                  {/* Character Image */}
                  <div className="relative mx-auto mb-4 w-32 h-40 overflow-hidden rounded-lg">
                    <motion.img
                      src={character.image}
                      alt={character.name}
                      className="w-full h-full object-cover filter group-hover:scale-110 transition-transform duration-500"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-${character.color}/20 to-transparent`} />
                  </div>

                  <CardTitle className="text-2xl font-bebas font-bold text-center tracking-wide">
                    <span className={`text-${character.color}`}>{character.name}</span>
                  </CardTitle>
                  
                  <CardDescription className="text-center">
                    <Badge variant="outline" className={`border-${character.color} text-${character.color}`}>
                      {character.race}
                    </Badge>
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Power Level:</span>
                      <span className={`font-bold text-${character.color}`}>{character.powerLevel}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Signature Move:</span>
                      <span className="font-semibold text-primary">{character.signature}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {character.description}
                  </p>

                  <div>
                    <h4 className="font-semibold mb-2 text-foreground">Special Abilities:</h4>
                    <div className="flex flex-wrap gap-1">
                      {character.abilities.map((ability, i) => (
                        <Badge 
                          key={i} 
                          variant="secondary" 
                          className="text-xs bg-muted/50 hover:bg-muted transition-colors duration-200 bg-white"
                        >
                          {ability}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Power Level Indicator */}
                  <div className="pt-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Battle Power</span>
                      <span>{Math.floor(Math.random() * 20) + 80}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <motion.div
                        className={`h-2 bg-gradient-to-r from-${character.color} to-${character.color}/70 rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.floor(Math.random() * 20) + 80}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    </div>
                  </div>
                </CardContent>

                {/* Hover Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br from-${character.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Character Dots Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: Math.ceil(characters.length / charactersPerView) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * charactersPerView)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / charactersPerView) === index
                  ? 'bg-primary'
                  : 'bg-muted hover:bg-muted-foreground'
              }`}
            />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="energy-border rounded-lg p-8 bg-card/30 backdrop-blur-sm max-w-2xl mx-auto">
            <h3 className="text-2xl font-bebas font-bold text-primary mb-4 tracking-wide">
              Power Levels Rising!
            </h3>
            <p className="text-muted-foreground mb-6">
              These are some of the incredible warriors from the Dragon Ball Z universe. 
              Each character has unique abilities, transformations, and an epic story to tell.
            </p>
            <motion.div
              className="text-4xl"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0] 
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatType: "reverse" 
              }}
            >
              ⚡ 🐉 ⚡
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CharacterSlider;