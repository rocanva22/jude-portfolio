import { redirect } from "next/navigation";

// Les projets sont présentés dans la section "Selected Works" de l'accueil.
export default function ProjectsIndex() {
  redirect("/#works");
}
