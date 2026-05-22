import { getAdminStats } from "@/features/admin/queries";

type PageProps = {
  searchParams: Promise<{ key?: string }>;
};

export default async function AdminPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const adminSecret = process.env.ADMIN_SECRET;

  if (!adminSecret || params.key !== adminSecret) {
    return (
      <div className="container-narrow section-padding">
        <p className="text-sm text-muted">Unauthorized</p>
      </div>
    );
  }

  let stats;
  try {
    stats = await getAdminStats();
  } catch {
    return (
      <div className="container-narrow section-padding">
        <p className="text-sm text-red-600">
          Admin error: pastikan SUPABASE_SERVICE_ROLE_KEY sudah diset.
        </p>
      </div>
    );
  }

  return (
    <div className="container-narrow section-padding">
      <h1 className="text-2xl font-bold">KasBot Admin</h1>
      <p className="mt-1 text-sm text-muted">Market validation dashboard</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total leads" value={stats.totalLeads} />
        <StatCard label="Total events" value={stats.totalEvents} />
        <StatCard
          label="Conversion (lead / hero CTA)"
          value={`${stats.conversionRate}%`}
        />
        <StatCard label="waitlist_submitted events" value={stats.waitlistSubmits} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <StatCard label="hero_cta_clicked" value={stats.heroClicks} />
      </div>

      <h2 className="mt-10 text-lg font-semibold">Recent waitlists</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border dark:border-border-dark">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-border bg-surface dark:border-border-dark dark:bg-surface-dark">
            <tr>
              <th className="px-4 py-3 font-medium">Nama</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Usaha</th>
              <th className="px-4 py-3 font-medium">Source</th>
              <th className="px-4 py-3 font-medium">Waktu</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentWaitlists.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-muted">
                  Belum ada data
                </td>
              </tr>
            ) : (
              stats.recentWaitlists.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border last:border-0 dark:border-border-dark"
                >
                  <td className="px-4 py-3">{row.name}</td>
                  <td className="px-4 py-3">{row.phone}</td>
                  <td className="px-4 py-3">{row.business_type}</td>
                  <td className="px-4 py-3">{row.source}</td>
                  <td className="px-4 py-3 text-muted">
                    {new Date(row.created_at).toLocaleString("id-ID")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 dark:border-border-dark dark:bg-surface-dark">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
