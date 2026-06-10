import { profile } from './data/career';
import { useKit } from './hooks/useKit';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { StatsStrip, CareerTimeline, AttributeBars } from './components/Sections';
import { MatchHistory, TrophyCabinet, Academy, ContactAgent, Footer } from './components/MoreSections';

export default function App() {
  const { kit, cycleKit } = useKit();

  return (
    <>
      <Nav kit={kit} onCycleKit={cycleKit} />
      <Hero
        firstName={profile.firstName}
        lastName={profile.lastName}
        tagline={profile.tagline}
        bio={profile.bio}
        card={profile.card}
        contact={profile.contact}
      />
      <StatsStrip stats={profile.stats} />
      <CareerTimeline seasons={profile.seasons} />
      <AttributeBars groups={profile.attributeGroups} />
      <MatchHistory matches={profile.matches} />
      <TrophyCabinet trophies={profile.trophies} />
      <Academy academy={profile.academy} />
      <ContactAgent contact={profile.contact} />
      <Footer contact={profile.contact} />
    </>
  );
}
