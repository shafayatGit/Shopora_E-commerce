// components/UserInfo.jsx
"use client";
import { useUser } from "@clerk/nextjs";

export default function UserInfo() {
  const { isSignedIn, user } = useUser();

  if (!isSignedIn) return <div>Not signed in</div>;

  return (
    <div>
      <img src={user?.imageUrl} alt="avatar" className="w-12 h-12 rounded" />
      <div>{user?.firstName} {user?.lastName}</div>
      <div>{user?.primaryEmailAddress?.emailAddress || "no email"}</div>
      {/* publicMetadata is safe to read on client */}
      <pre>{JSON.stringify(user?.publicMetadata, null, 2)}</pre>
    </div>
  );
}
