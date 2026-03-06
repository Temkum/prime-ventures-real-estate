import BackToTop from '@/components/BackToTop';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import TeamMembersComponent from '@/components/TeamMembers';

export default function TeamPage() {
  return (
    <>
      <Header />
      <TeamMembersComponent />
      <Footer />
      <BackToTop />
    </>
  );
}
