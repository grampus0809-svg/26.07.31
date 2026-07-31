import { CommunityDetail } from "@/components/CommunityDetail";

export default function WarningDetailPage({ params }: { params: { id: string } }) {
  return <CommunityDetail category="warning" id={params.id} />;
}
