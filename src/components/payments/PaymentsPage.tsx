import { useState } from "react";
import { DollarSign, TrendingUp, CreditCard, Plus, Edit, Trash2, MoreVertical } from "lucide-react";
import { Button } from "../ui/button";
import { StatCard } from "../StatCard";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const plans = [
  {
    id: 1,
    name: "Monthly",
    duration: "30 days",
    price: "₹2,500",
    members: 145,
    color: "bg-blue-50 border-blue-200"
  },
  {
    id: 2,
    name: "Quarterly",
    duration: "90 days",
    price: "₹6,500",
    members: 95,
    color: "bg-emerald-50 border-emerald-200"
  },
  {
    id: 3,
    name: "Yearly",
    duration: "365 days",
    price: "₹22,000",
    members: 55,
    color: "bg-purple-50 border-purple-200"
  },
];

const recentPayments = [
  {
    id: 1,
    member: "Sneha Rao",
    amount: "₹2,700",
    date: "2 Nov 2024",
    method: "UPI",
    status: "paid",
  },
  {
    id: 2,
    member: "Rohit Sharma",
    amount: "₹2,500",
    date: "1 Nov 2024",
    method: "Card",
    status: "paid",
  },
  {
    id: 3,
    member: "Priya Patel",
    amount: "₹6,500",
    date: "31 Oct 2024",
    method: "UPI",
    status: "paid",
  },
  {
    id: 4,
    member: "Arjun Kumar",
    amount: "₹2,500",
    date: "30 Oct 2024",
    method: "Cash",
    status: "paid",
  },
  {
    id: 5,
    member: "Karthik Reddy",
    amount: "₹2,500",
    date: "29 Oct 2024",
    method: "UPI",
    status: "pending",
  },
];

const monthlyRevenue = [
  { month: "May", revenue: 142000 },
  { month: "Jun", revenue: 138000 },
  { month: "Jul", revenue: 165000 },
  { month: "Aug", revenue: 178000 },
  { month: "Sep", revenue: 195000 },
  { month: "Oct", revenue: 210000 },
  { month: "Nov", revenue: 225000 },
];

export function PaymentsPage() {
  const [showAddPlanModal, setShowAddPlanModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Payments & Plans</h1>
          <p className="text-gray-600">Manage membership plans and track revenue</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Revenue This Month"
          value="₹2,25,000"
          icon={DollarSign}
          trend={{ value: 15, isPositive: true }}
          bgColor="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          title="Last Month"
          value="₹2,10,000"
          icon={TrendingUp}
          bgColor="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Total Revenue (YTD)"
          value="₹18,45,000"
          icon={CreditCard}
          trend={{ value: 22, isPositive: true }}
          bgColor="bg-purple-50"
          iconColor="text-purple-600"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">Membership Plans</h3>
          <Button onClick={() => setShowAddPlanModal(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Plan
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan.id} className={`bg-white rounded-2xl border-2 p-6 ${plan.color}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-gray-900 mb-1">{plan.name}</h4>
                  <p className="text-gray-600 text-sm">{plan.duration}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem className="gap-2">
                      <Edit className="w-4 h-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="gap-2 text-red-600">
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="mb-4">
                <p className="text-gray-900 text-3xl">{plan.price}</p>
              </div>
              <div className="pt-4 border-t border-gray-300">
                <p className="text-gray-600 text-sm">{plan.members} members enrolled</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Revenue by Month (₹)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px' }}
              formatter={(value: number) => `₹${value.toLocaleString()}`}
            />
            <Bar dataKey="revenue" fill="#3B82F6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-6">Recent Payments</h3>
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Member</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentPayments.map((payment) => (
                <TableRow key={payment.id} className="hover:bg-gray-50">
                  <TableCell>
                    <span className="text-gray-900">{payment.member}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-900">{payment.amount}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">{payment.date}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">{payment.method}</span>
                  </TableCell>
                  <TableCell>
                    {payment.status === "paid" ? (
                      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                        Paid
                      </Badge>
                    ) : (
                      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                        Pending
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={showAddPlanModal} onOpenChange={setShowAddPlanModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Plan</DialogTitle>
          </DialogHeader>
          <form className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="planName">Plan Name</Label>
              <Input id="planName" placeholder="e.g., Premium Monthly" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (Days)</Label>
              <Input id="duration" type="number" placeholder="30" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price (₹)</Label>
              <Input id="price" type="number" placeholder="2500" />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setShowAddPlanModal(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Plan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
