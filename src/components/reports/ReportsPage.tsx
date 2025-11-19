import { Download, FileText, Calendar } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { StatCard } from "../StatCard";
import { TrendingUp, Users, Target } from "lucide-react";

const revenueGrowth = [
  { month: "Jan", revenue: 95000 },
  { month: "Feb", revenue: 105000 },
  { month: "Mar", revenue: 118000 },
  { month: "Apr", revenue: 125000 },
  { month: "May", revenue: 142000 },
  { month: "Jun", revenue: 138000 },
  { month: "Jul", revenue: 165000 },
  { month: "Aug", revenue: 178000 },
  { month: "Sep", revenue: 195000 },
  { month: "Oct", revenue: 210000 },
  { month: "Nov", revenue: 225000 },
];

const attendanceTrends = [
  { month: "Jan", attendance: 2850 },
  { month: "Feb", attendance: 3120 },
  { month: "Mar", attendance: 3450 },
  { month: "Apr", attendance: 3680 },
  { month: "May", attendance: 3920 },
  { month: "Jun", attendance: 3750 },
  { month: "Jul", attendance: 4100 },
  { month: "Aug", attendance: 4320 },
  { month: "Sep", attendance: 4550 },
  { month: "Oct", attendance: 4780 },
  { month: "Nov", revenue: 4950 },
];

const planPopularity = [
  { name: "Monthly", value: 145, color: "#3B82F6" },
  { name: "Quarterly", value: 95, color: "#10B981" },
  { name: "Yearly", value: 55, color: "#F59E0B" },
];

const memberStatus = [
  { status: "Active", count: 268, color: "#10B981" },
  { status: "Inactive", count: 27, color: "#EF4444" },
];

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Track your gym's performance and growth</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-3 px-4 py-2 bg-white border border-gray-200 rounded-xl">
            <Calendar className="w-5 h-5 text-gray-400" />
            <Input 
              type="date" 
              className="border-0 p-0 h-auto focus-visible:ring-0"
              defaultValue="2024-01-01"
            />
            <span className="text-gray-400">to</span>
            <Input 
              type="date" 
              className="border-0 p-0 h-auto focus-visible:ring-0"
              defaultValue="2024-11-10"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <FileText className="w-4 h-4" />
            Download PDF
          </Button>
          <Button className="gap-2">
            <Download className="w-4 h-4" />
            Download Excel
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Revenue Growth"
          value="+137%"
          icon={TrendingUp}
          bgColor="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          title="Member Retention Rate"
          value="91%"
          icon={Users}
          trend={{ value: 5, isPositive: true }}
          bgColor="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Goal Achievement"
          value="87%"
          icon={Target}
          bgColor="bg-purple-50"
          iconColor="text-purple-600"
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Total Revenue Growth (₹)</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={revenueGrowth}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px' }}
              formatter={(value: number) => `₹${value.toLocaleString()}`}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#10B981" 
              strokeWidth={3} 
              dot={{ fill: '#10B981', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">Attendance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={attendanceTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px' }}
              />
              <Area 
                type="monotone" 
                dataKey="attendance" 
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">Plan Popularity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={planPopularity}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {planPopularity.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">Active vs Inactive Members</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={memberStatus} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" stroke="#6B7280" />
              <YAxis dataKey="status" type="category" stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px' }}
              />
              <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                {memberStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">Key Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
              <p className="text-emerald-900 mb-1">Revenue Milestone</p>
              <p className="text-emerald-700 text-sm">You've crossed ₹2L monthly revenue for the first time! 🎉</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-blue-900 mb-1">Peak Performance</p>
              <p className="text-blue-700 text-sm">October had the highest attendance with 4,780 check-ins</p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <p className="text-orange-900 mb-1">Action Required</p>
              <p className="text-orange-700 text-sm">23 memberships expiring in the next 7 days</p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
              <p className="text-purple-900 mb-1">Popular Choice</p>
              <p className="text-purple-700 text-sm">Monthly plans are the most popular with 49% enrollment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
