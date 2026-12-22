import ProblemDetailView from "@/components/ProblemDetailView";
import { getProblem, getSolutions } from "@/lib/api";

// Server part only fetches real data; labels/example text are
// translated in the client view with the EN/বাংলা toggle.
export default async function ProblemDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const real = await getProblem(id);
  const realSolutions = real ? await getSolutions(id) : [];
  return <ProblemDetailView id={id} real={real} realSolutions={realSolutions} />;
}
