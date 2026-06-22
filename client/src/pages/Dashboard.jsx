import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import api from '../api/client.js';

const COLORS = ['#4f46e5', '#16a34a', '#f59e0b', '#dc2626', '#0ea5e9', '#8b5cf6'];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/dashboard/stats')
      .then(({ data }) => setStats(data))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard…</div>;
  if (!stats) return <div className="card">Could not load dashboard.</div>;

  const cards = [
    { label: 'Total Members', value: stats.totalMembers, icon: '👤' },
    { label: 'New This Month', value: stats.newThisMonth, icon: '🆕' },
    { label: 'Active Groups', value: stats.activeGroups, icon: '👥' },
    { label: 'Upcoming Events', value: stats.upcomingEvents, icon: '📅' },
    { label: 'Open Prayer Requests', value: stats.openPrayers, icon: '🙏' },
    { label: 'Giving This Month', value: `$${stats.givingThisMonth.toLocaleString()}`, icon: '💰' },
  ];

  const attendanceData = (stats.attendanceTrend || []).map((a) => ({
    name: new Date(a.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    attendance: a.totalCount,
  }));

  const fundData = (stats.givingByFund || []).map((f) => ({
    name: f._id,
    value: f.total,
  }));

  return (
    <div>
      <div className="page-head">
        <h1>📊 Dashboard</h1>
      </div>

      <div className="stat-grid">
        {cards.map((c) => (
          <div className="stat-card" key={c.label}>
            <span className="icon">{c.icon}</span>
            <div className="label">{c.label}</div>
            <div className="value">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Recent Attendance</h3>
          {attendanceData.length === 0 ? (
            <p className="muted">No attendance records yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={attendanceData}>
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="attendance" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card">
          <h3>Giving by Fund (This Month)</h3>
          {fundData.length === 0 ? (
            <p className="muted">No giving recorded this month.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={fundData} dataKey="value" nameKey="name" outerRadius={90} label>
                  {fundData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
