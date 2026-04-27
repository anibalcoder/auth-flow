import SignOutButton from '@/components/auth/sign-out';
import { auth } from '@auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) redirect('/api/auth/signin');

  return (
    <div>
      <SignOutButton />
    </div>
  );
}
