import { getAllProjects } from "@/lib/content";
import { ClientHome } from "@/components/home/ClientHome";

export default async function Home() {
  const projects = await getAllProjects();
  // Use the most recent project as the default hero background
  const initialHero = projects[0]?.coverImage || "";

  return <ClientHome projects={projects} initialHeroImage={initialHero} />;
}
