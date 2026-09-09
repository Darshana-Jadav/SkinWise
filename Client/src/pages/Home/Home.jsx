import Hero from "../../components/Hero/Hero";
import MovingBanner from "../../components/MovingBanner/MovingBanner";
import TopPicks from "../../components/TopPicks/TopPicks";

function Home() {
  return (
    <>
      <MovingBanner />
      <Hero />
      <TopPicks />
    </>
  );
}

export default Home;