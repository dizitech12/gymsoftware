import { useState } from "react";
import { Search, Filter, UserPlus, Download, MessageSquare, MoreVertical, Edit, Trash2, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { AddMemberModal } from "./AddMemberModal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const membersData = [
  {
    id: 1,
    name: "Rohit Sharma",
    email: "rohit@example.com",
    phone: "+91 98765 43210",
    plan: "Monthly",
    startDate: "10 Oct 2024",
    expiryDate: "10 Nov 2024",
    attendance: 24,
    status: "active",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya@example.com",
    phone: "+91 98765 43211",
    plan: "Quarterly",
    startDate: "15 Aug 2024",
    expiryDate: "15 Nov 2024",
    attendance: 68,
    status: "active",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
  },
  {
    id: 3,
    name: "Arjun Kumar",
    email: "arjun@example.com",
    phone: "+91 98765 43212",
    plan: "Monthly",
    startDate: "05 Oct 2024",
    expiryDate: "13 Nov 2024",
    attendance: 22,
    status: "expiring",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
  },
  {
    id: 4,
    name: "Sneha Rao",
    email: "sneha@example.com",
    phone: "+91 98765 43213",
    plan: "Yearly",
    startDate: "01 Jan 2024",
    expiryDate: "01 Jan 2025",
    attendance: 245,
    status: "active",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
  },
  {
    id: 5,
    name: "Vikram Singh",
    email: "vikram@example.com",
    phone: "+91 98765 43214",
    plan: "Monthly",
    startDate: "20 Sep 2024",
    expiryDate: "05 Nov 2024",
    attendance: 18,
    status: "expired",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop"
  },
  {
    id: 6,
    name: "Ananya Desai",
    email: "ananya@example.com",
    phone: "+91 98765 43215",
    plan: "Quarterly",
    startDate: "10 Sep 2024",
    expiryDate: "10 Dec 2024",
    attendance: 52,
    status: "active",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
  },
  {
    id: 7,
    name: "Karthik Reddy",
    email: "karthik@example.com",
    phone: "+91 98765 43216",
    plan: "Monthly",
    startDate: "25 Oct 2024",
    expiryDate: "25 Nov 2024",
    attendance: 12,
    status: "active",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop"
  },
  {
    id: 8,
    name: "Meera Nair",
    email: "meera@example.com",
    phone: "+91 98765 43217",
    plan: "Monthly",
    startDate: "12 Oct 2024",
    expiryDate: "17 Nov 2024",
    attendance: 20,
    status: "expiring",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"
  },
];

export function MembersPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Active</Badge>;
      case "expired":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Expired</Badge>;
      case "expiring":
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">Expiring Soon</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const filteredMembers = membersData.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.phone.includes(searchQuery);
    const matchesStatus = statusFilter === "all" || member.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Members Management</h1>
          <p className="text-gray-600">Manage all your gym members in one place</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Bulk Message
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <Button onClick={() => setShowAddModal(true)} className="gap-2">
            <UserPlus className="w-4 h-4" />
            Add Member
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search by name, email, or phone..."
              className="pl-11"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Members</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="expiring">Expiring Soon</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Member</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow key={member.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <span className="text-gray-900">{member.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-gray-900 text-sm">{member.email}</p>
                      <p className="text-gray-500 text-sm">{member.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-900">{member.plan}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">{member.startDate}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">{member.expiryDate}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-900">{member.attendance} visits</span>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(member.status)}
                  </TableCell>
                  <TableCell className="text-right">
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
                        <DropdownMenuItem className="gap-2">
                          <RefreshCw className="w-4 h-4" />
                          Renew
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-red-600">
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-gray-600 text-sm">
            Showing {filteredMembers.length} of {membersData.length} members
          </p>
        </div>
      </div>

      <AddMemberModal open={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  );
}
