import { getOperationsRepository } from "@/server/repositories/provider";
import { SettingsScreen } from "@/components/profile/settings-screen";

export default async function SettingsPage() {
  const repository = getOperationsRepository();
  const [users, profiles] = await Promise.all([
    repository.listUsers(),
    repository.listCuratorProfiles(),
  ]);

  return <SettingsScreen users={users} profiles={profiles} />;
}
