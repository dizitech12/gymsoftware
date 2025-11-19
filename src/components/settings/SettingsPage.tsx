import { Building2, Clock, Users, CreditCard, Palette, Database } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your gym's configuration and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-3">
          <TabsTrigger value="profile">Gym Profile</TabsTrigger>
          <TabsTrigger value="hours">Hours & Staff</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-50 rounded-xl">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Gym Information</h3>
                <p className="text-gray-600 text-sm">Basic details about your gym</p>
              </div>
            </div>

            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="gymName">Gym Name</Label>
                <Input id="gymName" defaultValue="GymFlow Fitness Center" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gymPhone">Phone Number</Label>
                  <Input id="gymPhone" defaultValue="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gymEmail">Email Address</Label>
                  <Input id="gymEmail" type="email" defaultValue="contact@gymflow.com" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="gymAddress">Address</Label>
                <Textarea 
                  id="gymAddress" 
                  rows={3}
                  defaultValue="123 Fitness Street, Koramangala, Bangalore - 560034"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gymCity">City</Label>
                  <Input id="gymCity" defaultValue="Bangalore" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gymState">State</Label>
                  <Input id="gymState" defaultValue="Karnataka" />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button>Save Changes</Button>
              </div>
            </form>
          </div>
        </TabsContent>

        <TabsContent value="hours" className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-50 rounded-xl">
                <Clock className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Operating Hours</h3>
                <p className="text-gray-600 text-sm">Set your gym's working hours</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { day: "Monday", from: "06:00", to: "22:00" },
                { day: "Tuesday", from: "06:00", to: "22:00" },
                { day: "Wednesday", from: "06:00", to: "22:00" },
                { day: "Thursday", from: "06:00", to: "22:00" },
                { day: "Friday", from: "06:00", to: "22:00" },
                { day: "Saturday", from: "07:00", to: "20:00" },
                { day: "Sunday", from: "08:00", to: "18:00" },
              ].map((schedule) => (
                <div key={schedule.day} className="flex items-center gap-4">
                  <div className="w-32">
                    <span className="text-gray-900">{schedule.day}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    <Input type="time" defaultValue={schedule.from} className="w-32" />
                    <span className="text-gray-500">to</span>
                    <Input type="time" defaultValue={schedule.to} className="w-32" />
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </div>

            <Separator className="my-6" />

            <div>
              <h4 className="text-gray-900 mb-4">Holiday Schedule</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-900">Republic Day - Jan 26, 2025</span>
                  <Button variant="ghost" size="sm">Remove</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-900">Independence Day - Aug 15, 2025</span>
                  <Button variant="ghost" size="sm">Remove</Button>
                </div>
                <Button variant="outline" className="w-full">Add Holiday</Button>
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <Button>Save Changes</Button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-50 rounded-xl">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Staff Roles & Permissions</h3>
                <p className="text-gray-600 text-sm">Manage access levels for your team</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                <div>
                  <p className="text-gray-900 mb-1">Admin Access</p>
                  <p className="text-gray-600 text-sm">Full access to all features</p>
                </div>
                <Badge className="bg-blue-100 text-blue-700">2 users</Badge>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                <div>
                  <p className="text-gray-900 mb-1">Trainer Access</p>
                  <p className="text-gray-600 text-sm">View members and mark attendance</p>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700">6 users</Badge>
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                <div>
                  <p className="text-gray-900 mb-1">Reception Access</p>
                  <p className="text-gray-600 text-sm">Check-in members and manage payments</p>
                </div>
                <Badge className="bg-purple-100 text-purple-700">3 users</Badge>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-orange-50 rounded-xl">
                <CreditCard className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Payment Integration</h3>
                <p className="text-gray-600 text-sm">Connect your payment gateway</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="razorpayKey">Razorpay API Key</Label>
                <Input id="razorpayKey" placeholder="rzp_live_xxxxxxxxxxxx" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="razorpaySecret">Razorpay Secret Key</Label>
                <Input id="razorpaySecret" type="password" placeholder="••••••••••••••••" />
              </div>
              <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-emerald-900">Payment gateway is connected</span>
                </div>
                <Button variant="outline" size="sm">Test Connection</Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-pink-50 rounded-xl">
                <Palette className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Theme Customization</h3>
                <p className="text-gray-600 text-sm">Personalize your dashboard appearance</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 mb-1">Dark Mode</p>
                  <p className="text-gray-600 text-sm">Switch to dark theme</p>
                </div>
                <Switch />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 mb-1">Compact View</p>
                  <p className="text-gray-600 text-sm">Reduce spacing and padding</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-50 rounded-xl">
                <Database className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Data Export & Backup</h3>
                <p className="text-gray-600 text-sm">Download and backup your data</p>
              </div>
            </div>

            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                Export All Members Data (CSV)
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Export Payment History (Excel)
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Export Attendance Records (PDF)
              </Button>
              <Separator className="my-4" />
              <Button className="w-full">Create Full Backup</Button>
              <p className="text-gray-500 text-sm text-center">Last backup: Nov 8, 2024 at 10:30 PM</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
