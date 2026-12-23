import Inquiry from "./Inquiry";

export default async function StartPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const id = typeof service === "string" ? service : undefined;
  return <Inquiry key={id} serviceId={id} />;
}
