import Landing from "@/components/Landing";

export default async function ReferralPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  return <Landing referredBy={code} />;
}
