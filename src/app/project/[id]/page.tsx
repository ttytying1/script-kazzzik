import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ProjectView } from "@/components/dashboard/project-view";
import type { Project } from "@/types";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!project) redirect("/dashboard");

  return <ProjectView project={project as Project} />;
}
