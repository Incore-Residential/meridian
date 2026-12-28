import { useEffect } from "react";
import MeridianNav from "@/components/meridian/MeridianNav";
import MeridianHero from "@/components/meridian/MeridianHero";
import MeridianConstruction from "@/components/meridian/MeridianConstruction";
import MeridianStory from "@/components/meridian/MeridianStory";
import MeridianAmenities from "@/components/meridian/MeridianAmenities";
import MeridianFloorPlans from "@/components/meridian/MeridianFloorPlans";
import MeridianLocation from "@/components/meridian/MeridianLocation";
import MeridianContact from "@/components/meridian/MeridianContact";
import MeridianFooter from "@/components/meridian/MeridianFooter";

const Index = () => {
  // Direct links from print and email can arrive before React mounts the section.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section?.tagName === "SECTION") {
      section.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-cloud-white font-inter">
      <MeridianNav />
      <MeridianHero />
      <MeridianConstruction />
      <MeridianStory />
      <MeridianAmenities />
      <MeridianFloorPlans />
      <MeridianLocation />
      <MeridianContact />
      <MeridianFooter />
    </div>
  );
};

export default Index;
