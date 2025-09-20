import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Story from '@/components/Story';
import CharacterSlider from '@/components/CharacterSlider';
import DragonBallTracker from '@/components/DragonBallTracker';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-space">
      <Navigation />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="story">
          <Story />
        </section>
        
        <section id="characters">
          <CharacterSlider />
        </section>
        
        <section id="tracker">
          <DragonBallTracker />
        </section>
      </main>

      <footer className="bg-card/50 backdrop-blur-sm border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 dragon-ball rounded-full flex items-center justify-center">
              <span className="text-dragon-star text-sm font-bold">⭐</span>
            </div>
            <span className="font-dbz font-bold text-xl text-primary drop-shadow-lg tracking-wider">Dragon Ball Z</span>
            <span className="text-ki-energy">悟</span>
          </div>
          <p className="text-muted-foreground mb-2">
            Explore the legendary world of Dragon Ball Z
          </p>
          <p className="text-sm text-muted-foreground">
            "The power comes in response to a need, not a desire." - Goku
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;