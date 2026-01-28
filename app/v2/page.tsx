import { getAllProjects } from "@/lib/content";
import { ReelCanvas } from "@/components/v2/ReelCanvas";

export default async function V2Page() {
    const projects = await getAllProjects();
    return <ReelCanvas projects={projects} />;
}
