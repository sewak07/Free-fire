import Layout from "../components/layout/Layout";

import TournamentHero from "../components/tournament/TournamentHero";
import TournamentDetails from "../components/tournament/TournamentDetails";
import TeamRequirements from "../components/tournament/TeamRequirements";
import RegistrationSection from "../components/tournament/RegistrationSection";


function Tournament() {

  return (

    <Layout>

      <TournamentHero />

      <TournamentDetails />

      <TeamRequirements />

      <RegistrationSection />

    </Layout>

  );

}


export default Tournament;