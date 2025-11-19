import { useState } from "react";
import { Calendar, Download, QrCode, UserCheck, Clock, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { StatCard } from "../StatCard";
import { Badge } from "../ui/badge";

const todayAttendance = [
  {
    id: 1,
    name: "Rohit Sharma",
    checkIn: "06:30 AM",
    checkOut: "08:15 AM",
    duration: "1h 45m",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
  },
  {
    id: 2,
    name: "Priya Patel",
    checkIn: "07:00 AM",
    checkOut: "08:30 AM",
    duration: "1h 30m",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
  },
  {
    id: 3,
    name: "Arjun Kumar",
    checkIn: "07:45 AM",
    checkOut: "09:00 AM",
    duration: "1h 15m",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
  },
  {
    id: 4,
    name: "Sneha Rao",
    checkIn: "08:15 AM",
    checkOut: "—",
    duration: "—",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
  },
  {
    id: 5,
    name: "Ananya Desai",
    checkIn: "09:00 AM",
    checkOut: "—",
    duration: "—",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
  },
  {
    id: 6,
    name: "Karthik Reddy",
    checkIn: "09:30 AM",
    checkOut: "—",
    duration: "—",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop"
  },
  {
    id: 7,
    name: "Meera Nair",
    checkIn: "10:00 AM",
    checkOut: "—",
    duration: "—",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"
  },
];

const topMembers = [
  { name: "Sneha Rao", visits: 28, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
  { name: "Priya Patel", visits: 26, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
  { name: "Rohit Sharma", visits: 24, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
];

export function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Attendance Tracking</h1>
          <p className="text-gray-600">Monitor daily check-ins and member activity</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <QrCode className="w-4 h-4" />
            Scan QR Code
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Check-ins Today"
          value="142"
          icon={UserCheck}
          trend={{ value: 8, isPositive: true }}
          bgColor="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Average Duration"
          value="1h 32m"
          icon={Clock}
          bgColor="bg-purple-50"
          iconColor="text-purple-600"
        />
        <StatCard
          title="Peak Hour"
          value="7:00 AM"
          icon={TrendingUp}
          bgColor="bg-emerald-50"
          iconColor="text-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-gray-900">Today's Check-ins</h3>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-auto"
              />
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>Member</TableHead>
                  <TableHead>Check-in</TableHead>
                  <TableHead>Check-out</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todayAttendance.map((record) => (
                  <TableRow key={record.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={record.avatar} />
                          <AvatarFallback>{record.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <span className="text-gray-900">{record.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-gray-900">{record.checkIn}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-gray-600">{record.checkOut}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-gray-600">{record.duration}</span>
                    </TableCell>
                    <TableCell>
                      {record.checkOut === "—" ? (
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                          In Gym
                        </Badge>
                      ) : (
                        <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">
                          Completed
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-6">Most Frequent Members</h3>
          <div className="space-y-4">
            {topMembers.map((member, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  {index + 1}
                </div>
                <Avatar>
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-gray-900">{member.name}</p>
                  <p className="text-gray-600 text-sm">{member.visits} visits this month</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="text-gray-900 mb-4">Quick Check-in</h4>
            <Input placeholder="Search member to check-in..." className="mb-3" />
            <Button className="w-full gap-2">
              <UserCheck className="w-4 h-4" />
              Mark Attendance
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
