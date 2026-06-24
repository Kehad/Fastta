"use client";

import { useMemo } from "react";

interface AnalyticsDashboardProps {
  orders: any[];
  feedback: any[];
  menuItems: { id: string; name: string }[];
}

export default function AnalyticsDashboard({ orders, feedback, menuItems }: AnalyticsDashboardProps) {
  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const fulfilledOrders = orders.filter(o => o.order_status === "completed").length;
    const totalEarned = orders.filter(o => o.payment_status === "confirmed").reduce((sum, o) => sum + (o.total_amount || 0), 0);

    const hourCounts: Record<number, number> = {};
    const dayCounts: Record<number, number> = {};
    
    orders.forEach(o => {
      const d = new Date(o.created_at);
      hourCounts[d.getHours()] = (hourCounts[d.getHours()] || 0) + 1;
      dayCounts[d.getDay()] = (dayCounts[d.getDay()] || 0) + 1;
    });

    const peakHour = Object.keys(hourCounts).length > 0 ? 
      parseInt(Object.keys(hourCounts).reduce((a, b) => hourCounts[parseInt(a)] > hourCounts[parseInt(b)] ? a : b)) : null;
      
    const peakDay = Object.keys(dayCounts).length > 0 ? 
      parseInt(Object.keys(dayCounts).reduce((a, b) => dayCounts[parseInt(a)] > dayCounts[parseInt(b)] ? a : b)) : null;

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    
    const formatHour = (hour: number | null) => {
      if (hour === null) return "N/A";
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const h = hour % 12 || 12;
      
      const nextHour = (hour + 1) % 24;
      const nextAmpm = nextHour >= 12 ? 'PM' : 'AM';
      const nextH = nextHour % 12 || 12;
      
      return `${h}:00 ${ampm} - ${nextH}:00 ${nextAmpm}`;
    };

    const productCounts: Record<string, number> = {};
    menuItems.forEach(item => {
      productCounts[item.name] = 0;
    });

    orders.forEach(o => {
      if (!o.description) return;
      const cleaned = o.description.replace(/Plate \d+: /g, "").split(/,|\n/);
      cleaned.forEach((str: string) => {
        const match = str.trim().match(/^(\d+)x\s(.+)$/);
        if (match) {
          const qty = parseInt(match[1]);
          const name = match[2].trim();
          productCounts[name] = (productCounts[name] || 0) + qty;
        }
      });
    });

    const sortedProducts = Object.entries(productCounts).sort((a, b) => b[1] - a[1]);
    const topProducts = sortedProducts.slice(0, 5).filter(p => p[1] > 0);
    const bottomProducts = sortedProducts.slice(-5).reverse();

    return {
      totalOrders,
      fulfilledOrders,
      totalEarned,
      peakHour: formatHour(peakHour),
      peakDay: peakDay !== null ? days[peakDay] : "N/A",
      topProducts,
      bottomProducts
    };
  }, [orders, menuItems]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      
      {/* Top Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
        <StatCard title="Total Orders" value={stats.totalOrders} icon="📦" color="#185FA5" />
        <StatCard title="Fulfilled Orders" value={stats.fulfilledOrders} icon="✅" color="#0EA66B" />
        <StatCard title="Total Earned" value={`₦${stats.totalEarned.toLocaleString()}`} icon="💰" color="#059669" />
        <StatCard title="Peak Hours" value={stats.peakHour} icon="⏰" color="#854F0B" />
        <StatCard title="Peak Day" value={stats.peakDay} icon="📅" color="#993556" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
        {/* Most Ordered */}
        <div style={{ background: "white", padding: 24, borderRadius: 16, border: "1px solid var(--color-border)" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--color-text-primary)", marginBottom: 16 }}>Most Ordered Food</h3>
          {stats.topProducts.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {stats.topProducts.map(([name, qty]) => (
                <div key={name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14 }}>
                  <span style={{ color: "var(--color-text-secondary)", fontWeight: 500 }}>{name}</span>
                  <span style={{ fontWeight: 700, color: "var(--color-brand)" }}>{qty} orders</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 14, color: "var(--color-text-tertiary)" }}>Not enough data yet.</div>
          )}
        </div>

        {/* Least Ordered */}
        <div style={{ background: "white", padding: 24, borderRadius: 16, border: "1px solid var(--color-border)" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--color-text-primary)", marginBottom: 16 }}>Least Ordered Products</h3>
          {stats.bottomProducts.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {stats.bottomProducts.map(([name, qty]) => (
                <div key={name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14 }}>
                  <span style={{ color: "var(--color-text-secondary)", fontWeight: 500 }}>{name}</span>
                  <span style={{ fontWeight: 700, color: "var(--color-text-tertiary)" }}>{qty} orders</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 14, color: "var(--color-text-tertiary)" }}>Not enough data yet.</div>
          )}
        </div>
      </div>

      {/* Feedback Section */}
      <div style={{ background: "white", padding: 24, borderRadius: 16, border: "1px solid var(--color-border)" }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--color-text-primary)", marginBottom: 16 }}>Customer Feedback & Support</h3>
        
        {feedback.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {feedback.map(f => (
              <div key={f.id} style={{ paddingBottom: 16, borderBottom: "1px solid var(--color-border)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ display: "flex", gap: 2 }}>
                    {[1,2,3,4,5].map(star => (
                      <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill={star <= f.rating ? "#FFB800" : "#EBEBF5"}>
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <span style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>
                    {new Date(f.created_at).toLocaleDateString()}
                  </span>
                </div>
                {f.comment && (
                  <div style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                    &quot;{f.comment}&quot;
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ fontSize: 14, color: "var(--color-text-tertiary)" }}>No customer feedback yet.</div>
        )}
      </div>

    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string, value: string | number, icon: string, color: string }) {
  return (
    <div style={{
      background: "white", borderRadius: 14, padding: "18px 18px",
      border: "1px solid var(--color-border)",
    }}>
      <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color: color, letterSpacing: "-0.5px" }}>
        {value}
      </div>
      <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 4 }}>
        {title}
      </div>
    </div>
  );
}
