import { LearningPath } from "@/frontend/pages/mapa-progreso/path";
export default function Page() {
  return (
    <LearningPath
      progress
      designPreview={
        process.env.VERCEL_ENV === "preview" ||
        process.env.NODE_ENV === "development"
      }
    />
  );
}
