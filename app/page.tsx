import ClassScheduleSection from "@/sections/class-schedule/class-schedule";
import CTASection from "@/sections/cta/cts";
import CTAFooterSection from "@/sections/footer/footer";
import HeroSection from "@/sections/hero/hero-1";
import KeyDetailsStrip from "@/sections/key-details-strip/key-details-strip-1";
import LocationOnlineSection from "@/sections/location/location";
import SocialProofSection from "@/sections/social-proof/social-proof";
import SyllabusCoverageSection from "@/sections/syllabus-coverage/syllabus-coverage";
import TeacherProfileSection from "@/sections/teacher-profile/teacher-profile";
import WhyThisClassSection from "@/sections/why-this-class/why-this-class";

const Index = () => {
  return (
    <main className="bg-background">
      <HeroSection />
      <KeyDetailsStrip />
      <WhyThisClassSection />
      <SyllabusCoverageSection />
      <SocialProofSection />
      <ClassScheduleSection />
      <CTASection />
      <TeacherProfileSection />
      <LocationOnlineSection />
      <CTAFooterSection />
    </main>
  );
};

export default Index;
