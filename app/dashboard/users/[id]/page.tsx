import UserDetailClient from "@/app/dashboard/users/[id]/userDetailClient";

export default function UserDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <UserDetailClient id={Number(params.id)} />;
}

