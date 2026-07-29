import Layout from "../components/layout/Layout";

import Hero from "../components/home/Hero";
import Overview from "../components/home/Overview";
import TournamentInfo from "../components/home/TournamentInfo";
import Countdown from "../components/home/Countdown";
import RegisterSteps from "../components/home/RegisterSteps";
import CTA from "../components/home/CTA";
import FloatingWhatsApp from "../components/home/FloatingWhatsApp";
import TournamentHighlights from "../components/home/TournamentHighlights";
import FAQ from "../components/home/FAQ";
import PrizePool from "../components/home/PrizePool";
import RegistrationProgress from "../components/home/RegistrationProgress";
import TournamentFormat from "../components/home/TournamentFormat";
import Schedule from "../components/home/Schedule";

function Home() {
    return (
        <Layout>

            <Hero />

            <Overview />

            <TournamentHighlights />

            <RegistrationProgress />

            <Countdown />

            <Schedule />

            <TournamentFormat />

            <TournamentInfo />

            <PrizePool />

            <RegisterSteps />

            <FAQ />

            <CTA />

            <FloatingWhatsApp />

        </Layout>
    );
}

export default Home;