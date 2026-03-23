import { useAppStore } from '@/lib/store';
import { formatCurrency, computeGSTSummary } from '@/lib/calculations';
import { 
  Users, 
  FileText, 
  TrendingUp,
  Activity,
  Clock,
  Building2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function AdminDashboard() {
  const { users, invoices, activityLogs } = useAppStore();
  
  const businessUsers = users.filter(u => u.role === 'user');
  
  // Calculate system-wide metrics
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
  const totalInvoices = invoices.length;
  const gstSummary = computeGSTSummary(invoices);
  
  // Revenue per user
  const userRevenue = businessUsers.map(user => {
    const userInvoices = invoices.filter(inv => inv.userId === user.id);
    const revenue = userInvoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
    return {
      name: user.companyName.split(' ')[0],
      revenue,
      invoices: userInvoices.length,
    };
  }).sort((a, b) => b.revenue - a.revenue);
  
  // Monthly revenue trend
  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - i));
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    const monthNum = date.getMonth();
    
    const monthInvoices = invoices.filter(inv => {
      const invDate = new Date(inv.invoiceDate);
      return invDate.getMonth() === monthNum && invDate.getFullYear() === year;
    });
    
    return {
      month: `${month} ${year.toString().slice(-2)}`,
      revenue: monthInvoices.reduce((sum, inv) => sum + inv.grandTotal, 0),
      count: monthInvoices.length,
    };
  });
  
  // Recent activity
  const recentActivity = activityLogs.slice(0, 10);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">System-wide overview and analytics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="metric-label">Total Users</p>
              <p className="metric-value mt-1">{businessUsers.length}</p>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="metric-label">Total Revenue</p>
              <p className="metric-value mt-1">{formatCurrency(totalRevenue)}</p>
            </div>
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="metric-label">Total Invoices</p>
              <p className="metric-value mt-1">{totalInvoices}</p>
            </div>
            <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-info" />
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="metric-label">Total GST</p>
              <p className="metric-value mt-1">{formatCurrency(gstSummary.totalTax)}</p>
            </div>
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="month" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(175, 60%, 35%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(175, 60%, 35%)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Revenue Comparison */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Revenue by User</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userRevenue.slice(0, 5)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  type="number" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  width={80}
                />
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="revenue" fill="hsl(35, 95%, 55%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Users Table & Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Users Overview */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">User Overview</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Invoices</th>
                  <th>Revenue</th>
                  <th>Last Login</th>
                </tr>
              </thead>
              <tbody>
                {businessUsers.map((user) => {
                  const userInvoices = invoices.filter(inv => inv.userId === user.id);
                  const revenue = userInvoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
                  return (
                    <tr key={user.id}>
                      <td>
                        <div>
                          <p className="font-medium text-foreground">{user.companyName}</p>
                          <p className="text-xs text-muted-foreground">{user.name}</p>
                        </div>
                      </td>
                      <td>{userInvoices.length}</td>
                      <td className="font-medium">{formatCurrency(revenue)}</td>
                      <td className="text-muted-foreground text-sm">
                        {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Recent Activity
          </h3>
          {recentActivity.length > 0 ? (
            <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
              {recentActivity.map((log) => {
                const user = users.find(u => u.id === log.userId);
                return (
                  <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{log.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{user?.name || 'Unknown'}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(log.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-muted-foreground">
              No activity recorded yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
