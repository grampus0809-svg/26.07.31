import { CommunityDetail } from "@/components/CommunityDetail";

export default function HumorDetailPage({ params }: { params: { id: string } }) {
  return <CommunityDetail category="humor" id={params.id} />;
}
