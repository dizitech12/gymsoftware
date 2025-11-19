import { useState } from "react";
import { UserPlus, Star, Phone, Mail, Users, Award } from "lucide-react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

const trainers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    specialization: "Strength & Conditioning",
    members: 42,
    attendance: 95,
    rating: 4.8,
    phone: "+91 98765 00001",
    email: "rajesh@gymflow.com",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop",
    experience: "8 years"
  },
  {
    id: 2,
    name: "Priya Sharma",
    specialization: "Yoga & Flexibility",
    members: 38,
    attendance: 98,
    rating: 4.9,
    phone: "+91 98765 00002",
    email: "priya@gymflow.com",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    experience: "6 years"
  },
  {
    id: 3,
    name: "Arjun Patel",
    specialization: "CrossFit & HIIT",
    members: 35,
    attendance: 92,
    rating: 4.7,
    phone: "+91 98765 00003",
    email: "arjun@gymflow.com",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    experience: "5 years"
  },
  {
    id: 4,
    name: "Neha Singh",
    specialization: "Weight Loss & Nutrition",
    members: 45,
    attendance: 96,
    rating: 4.8,
    phone: "+91 98765 00004",
    email: "neha@gymflow.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    experience: "7 years"
  },
  {
    id: 5,
    name: "Vikram Reddy",
    specialization: "Bodybuilding & Mass Gain",
    members: 32,
    attendance: 94,
    rating: 4.6,
    phone: "+91 98765 00005",
    email: "vikram@gymflow.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    experience: "9 years"
  },
  {
    id: 6,
    name: "Anjali Desai",
    specialization: "Pilates & Core Training",
    members: 28,
    attendance: 97,
    rating: 4.9,
    phone: "+91 98765 00006",
    email: "anjali@gymflow.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    experience: "4 years"
  },
];

export function TrainersPage() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Trainers & Staff</h1>
          <p className="text-gray-600">Manage your gym's training professionals</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="gap-2">
          <UserPlus className="w-4 h-4" />
          Add Trainer
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={trainer.avatar} />
                <AvatarFallback>{trainer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h4 className="text-gray-900 mb-1">{trainer.name}</h4>
                <p className="text-gray-600 text-sm mb-2">{trainer.specialization}</p>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-900">{trainer.rating}</span>
                  <span className="text-gray-500 text-sm ml-1">rating</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Assigned Members</span>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-900">{trainer.members}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Experience</span>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span className="text-gray-900">{trainer.experience}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Attendance Rate</span>
                  <span className="text-gray-900">{trainer.attendance}%</span>
                </div>
                <Progress value={trainer.attendance} className="h-2" />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{trainer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{trainer.email}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
              <Button variant="outline" className="flex-1 text-sm">
                View Profile
              </Button>
              <Button className="flex-1 text-sm">
                Schedule
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Trainer</DialogTitle>
          </DialogHeader>
          <form className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="trainerName">Full Name</Label>
                <Input id="trainerName" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Input id="specialization" placeholder="e.g., Strength Training" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="trainerPhone">Phone Number</Label>
                <Input id="trainerPhone" type="tel" placeholder="+91 98765 43210" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="trainerEmail">Email Address</Label>
                <Input id="trainerEmail" type="email" placeholder="john@example.com" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="experience">Experience (Years)</Label>
                <Input id="experience" type="number" placeholder="5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salary">Monthly Salary (₹)</Label>
                <Input id="salary" type="number" placeholder="35000" />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Trainer</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
