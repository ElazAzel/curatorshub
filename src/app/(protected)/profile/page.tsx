import { getOperationsRepository } from "@/server/repositories/provider";
import { ProfileScreen } from "@/components/profile/profile-screen";

export default async function ProfilePage() {
  const repository = getOperationsRepository();
  const [users, profiles] = await Promise.all([
    repository.listUsers(),
    repository.listCuratorProfiles(),
  ]);

  return <ProfileScreen users={users} profiles={profiles} />;
}
