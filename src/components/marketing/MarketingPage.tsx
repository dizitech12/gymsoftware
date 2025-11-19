import { useState } from "react";
import { Send, MessageSquare, Mail, Bell, Plus, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const templates = [
  {
    id: 1,
    name: "Expiry Reminder",
    channel: "WhatsApp",
    message: "Hi {name}, your membership expires in 3 days. Renew now to continue your fitness journey! Call us at +91 98765 43210",
  },
  {
    id: 2,
    name: "New Year Offer",
    channel: "SMS",
    message: "🎉 New Year Special! Get 20% off on Annual Plans. Valid till Dec 31. Join now: gymflow.com/offer",
  },
  {
    id: 3,
    name: "Welcome Email",
    channel: "Email",
    message: "Welcome to GymFlow! We're excited to have you join our fitness family. Your journey to a healthier you starts today.",
  },
];

const campaignHistory = [
  {
    id: 1,
    name: "Diwali Discount Campaign",
    sent: "Oct 25, 2024",
    recipients: 268,
    delivered: 265,
    status: "completed"
  },
  {
    id: 2,
    name: "Weekly Expiry Reminders",
    sent: "Nov 3, 2024",
    recipients: 23,
    delivered: 23,
    status: "completed"
  },
  {
    id: 3,
    name: "Referral Program Launch",
    sent: "Nov 8, 2024",
    recipients: 295,
    delivered: 290,
    status: "completed"
  },
];

const engagementData = [
  { month: "Jun", rate: 65 },
  { month: "Jul", rate: 68 },
  { month: "Aug", rate: 72 },
  { month: "Sep", rate: 75 },
  { month: "Oct", rate: 78 },
  { month: "Nov", rate: 82 },
];

export function MarketingPage() {
  const [selectedTemplate, setSelectedTemplate] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Marketing & Communication</h1>
          <p className="text-gray-600">Engage with your members through automated messaging</p>
        </div>
      </div>

      <Tabs defaultValue="compose" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="compose">Compose</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="compose" className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-6">Create New Campaign</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="campaignName">Campaign Name</Label>
                  <Input id="campaignName" placeholder="e.g., Weekend Special Offer" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="channel">Channel</Label>
                  <Select>
                    <SelectTrigger id="channel">
                      <SelectValue placeholder="Select channel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="audience">Target Audience</Label>
                <Select>
                  <SelectTrigger id="audience">
                    <SelectValue placeholder="Select audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Members (295)</SelectItem>
                    <SelectItem value="active">Active Members (268)</SelectItem>
                    <SelectItem value="expiring">Expiring Soon (23)</SelectItem>
                    <SelectItem value="expired">Expired (27)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="message">Message</Label>
                  <Button type="button" variant="outline" size="sm" className="gap-2">
                    <Eye className="w-4 h-4" />
                    Preview
                  </Button>
                </div>
                <Textarea 
                  id="message" 
                  rows={6}
                  placeholder="Type your message here... Use {name} for personalization"
                  className="resize-none"
                />
                <p className="text-gray-500 text-sm">
                  Available variables: {"{name}"}, {"{plan}"}, {"{expiry}"}
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button type="button" variant="outline">
                  Save as Template
                </Button>
                <Button type="submit" className="gap-2">
                  <Send className="w-4 h-4" />
                  Send Campaign
                </Button>
              </div>
            </form>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-6">Engagement Rate</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px' }}
                  formatter={(value: number) => `${value}%`}
                />
                <Bar dataKey="rate" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="flex justify-end">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Template
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <div key={template.id} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-gray-900 mb-1">{template.name}</h4>
                    <Badge variant="outline" className="text-xs">
                      {template.channel === "WhatsApp" && <MessageSquare className="w-3 h-3 mr-1" />}
                      {template.channel === "SMS" && <Bell className="w-3 h-3 mr-1" />}
                      {template.channel === "Email" && <Mail className="w-3 h-3 mr-1" />}
                      {template.channel}
                    </Badge>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{template.message}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Edit
                  </Button>
                  <Button size="sm" className="flex-1">
                    Use Template
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-6">Campaign History</h3>
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead>Campaign Name</TableHead>
                    <TableHead>Sent Date</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Delivered</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaignHistory.map((campaign) => (
                    <TableRow key={campaign.id} className="hover:bg-gray-50">
                      <TableCell>
                        <span className="text-gray-900">{campaign.name}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-gray-600">{campaign.sent}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-gray-900">{campaign.recipients}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-gray-900">{campaign.delivered}</span>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                          {campaign.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
