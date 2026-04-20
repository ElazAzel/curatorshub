import { getCuratorWorkspace } from "@/server/services/team-service";
import { CuratorDetailScreen } from "@/components/team/curator-detail-screen";

export default async function CuratorDetailPage({
  params,
}: {
  params: Promise<{ curatorId: string }>;
}) {
  const { curatorId } = await params;
  const workspace = await getCuratorWorkspace(curatorId);

  return <CuratorDetailScreen {...workspace} />;
}
