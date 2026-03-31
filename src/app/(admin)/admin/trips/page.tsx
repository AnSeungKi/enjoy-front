import type { Metadata } from 'next';
import TripsAdminClient from './TripsAdminClient';

export const metadata: Metadata = {
  title: '여행 관리',
};

export default function AdminTripsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold md:text-3xl">여행 관리</h1>
      <TripsAdminClient />
    </div>
  );
}
