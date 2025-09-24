import Header from "@/components/Header/Header";
import About from "@/components/About/About";
import Hackathon from "@/components/Hackathon/Hackathon";
import Stages from "@/components/Stages/Stages";
import Object from "@/components/Object/Object";
import Goals from "@/components/Goals/Goals";
import TechnoPark from "@/components/TechoPark/TechnoPark";
import Zones from "@/components/Zones/Zones";
import Team from "@/components/Team/Team";
import Contacts from "@/components/Contacts/Contacts";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
      <div className="page">
        <Header/>
          <div className="main">
              <About/>
              <Hackathon/>
              <Stages/>
              <Object/>
              <Goals/>
              <TechnoPark/>
              <Zones/>
              <Team/>
              <Contacts/>
          </div>
          <Footer/>
      </div>
  );
}
