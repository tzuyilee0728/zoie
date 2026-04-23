import Landing from "@/components/Landing";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  return <Landing referredBy={ref ?? null} />;
}
