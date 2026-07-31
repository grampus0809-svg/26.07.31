import { CommunityDetail } from "@/components/CommunityDetail";

export default function GifDetailPage({ params }: { params: { id: string } }) {
  return <CommunityDetail category="gif" id={params.id} />;
}
