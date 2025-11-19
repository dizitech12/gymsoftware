import {
  Users,
  UserCheck,
  AlertCircle,
  Clock,
  DollarSign,
  UserPlus,
  CheckCircle,
  CreditCard,
  RefreshCw,
} from "lucide-react";
import { StatCard } from "../StatCard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../ui/avatar";
import { Badge } from "../ui/badge";

const memberGrowthData = [
  { month: "Apr", members: 120 },
  { month: "May", members: 145 },
  { month: "Jun", members: 165 },
  { month: "Jul", members: 190 },
  { month: "Aug", members: 210 },
  { month: "Sep", members: 235 },
  { month: "Oct", members: 268 },
  { month: "Nov", members: 295 },
];

const revenueData = [
  { month: "Apr", revenue: 125000 },
  { month: "May", revenue: 142000 },
  { month: "Jun", revenue: 138000 },
  { month: "Jul", revenue: 165000 },
  { month: "Aug", revenue: 178000 },
  { month: "Sep", revenue: 195000 },
  { month: "Oct", revenue: 210000 },
  { month: "Nov", revenue: 225000 },
];

const planDistribution = [
  { name: "Monthly", value: 145, color: "#3B82F6" },
  { name: "Quarterly", value: 95, color: "#10B981" },
  { name: "Yearly", value: 55, color: "#F59E0B" },
];

const recentActivities = [
  {
    id: 1,
    member: "Rohit Sharma",
    action: "renewed his plan",
    time: "2 hours ago",
    type: "renewal",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    member: "Priya Patel",
    action: "checked in",
    time: "3 hours ago",
    type: "checkin",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    member: "Arjun Kumar",
    action: "completed payment of ₹2,500",
    time: "5 hours ago",
    type: "payment",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    member: "Sneha Rao",
    action: "joined as new member",
    time: "6 hours ago",
    type: "signup",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    id: 5,
    member: "Vikram Singh",
    action: "checked in",
    time: "8 hours ago",
    type: "checkin",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
  },
];

export function DashboardPage() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "renewal":
        return <RefreshCw className="w-4 h-4 text-blue-600" />;
      case "checkin":
        return (
          <CheckCircle className="w-4 h-4 text-emerald-600" />
        );
      case "payment":
        return (
          <CreditCard className="w-4 h-4 text-purple-600" />
        );
      case "signup":
        return <UserPlus className="w-4 h-4 text-orange-600" />;
      default:
        return (
          <CheckCircle className="w-4 h-4 text-gray-600" />
        );
    }
  };

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? "Good Morning"
      : currentHour < 18
        ? "Good Afternoon"
        : "Good Evening";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-gray-900 mb-2">
          {greeting}, Girish 👋
        </h1>
        <p className="text-gray-600">
          Here's what's happening with your gym today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <div className="xl:col-span-2">
          <StatCard
            title="Total Members"
            value="295"
            icon={Users}
            trend={{ value: 12, isPositive: true }}
            bgColor="bg-blue-50"
            iconColor="text-blue-600"
          />
        </div>
        <div className="xl:col-span-2">
          <StatCard
            title="Active Members"
            value="268"
            icon={UserCheck}
            trend={{ value: 8, isPositive: true }}
            bgColor="bg-emerald-50"
            iconColor="text-emerald-600"
          />
        </div>
        <div className="xl:col-span-2">
          <StatCard
            title="Expiring in 7 Days"
            value="23"
            icon={AlertCircle}
            bgColor="bg-orange-50"
            iconColor="text-orange-600"
          />
        </div>
        <div className="xl:col-span-2">
          <StatCard
            title="Attendance Today"
            value="142"
            icon={Clock}
            trend={{ value: 5, isPositive: true }}
            bgColor="bg-purple-50"
            iconColor="text-purple-600"
          />
        </div>
        <div className="xl:col-span-2">
          <StatCard
            title="Monthly Revenue"
            value="₹2,25,000"
            icon={DollarSign}
            trend={{ value: 15, isPositive: true }}
            bgColor="bg-green-50"
            iconColor="text-green-600"
          />
        </div>
        <div className="xl:col-span-2">
          <StatCard
            title="New Signups This Week"
            value="18"
            icon={UserPlus}
            trend={{ value: 22, isPositive: true }}
            bgColor="bg-pink-50"
            iconColor="text-pink-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">
            Member Growth Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={memberGrowthData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E5E7EB"
              />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="members"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ fill: "#3B82F6", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">
            Monthly Revenue (₹)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E5E7EB"
              />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                }}
                formatter={(value: number) =>
                  `₹${value.toLocaleString()}`
                }
              />
              <Bar
                dataKey="revenue"
                fill="#10B981"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">
            Membership Plan Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={planDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {planDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {planDistribution.map((plan, index) => (
              <div
                key={index}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: plan.color }}
                  ></div>
                  <span className="text-gray-600 text-sm">
                    {plan.name}
                  </span>
                </div>
                <span className="text-gray-900">
                  {plan.value} members
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors"
              >
                <Avatar className="w-10 h-10">
                  <AvatarImage src={activity.avatar} />
                  <AvatarFallback>
                    {activity.member
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900">
                    <span className="font-medium">
                      {activity.member}
                    </span>{" "}
                    <span className="text-gray-600">
                      {activity.action}
                    </span>
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    {activity.time}
                  </p>
                </div>
                <div className="flex-shrink-0 bg-gray-50 p-2 rounded-lg">
                  {getActivityIcon(activity.type)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}