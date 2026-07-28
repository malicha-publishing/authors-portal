'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  BookOpen, 
  Package, 
  CreditCard, 
  BarChart3, 
  Megaphone, 
  Settings, 
  TrendingUp, 
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Plus,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

const adminStats = [
  { label: 'Total Authors', value: '1,247', change: '+12%', trend: 'up', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Active Projects', value: '89', change: '+5', trend: 'up', icon: BookOpen, color: 'text-green-500', bg: 'bg-green-500/10' },
  { label: 'Revenue (Month)', value: '₦12.4M', change: '+8%', trend: 'up', icon: CreditCard, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Pending Approvals', value: '23', change: '3 urgent', trend: 'down', icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-500/10' },
];

const recentProjects = [
  { id: 1, title: 'The Last Chapter', author: 'Chinua Achebe Jr.', status: 'editing', progress: 65, stage: 'Chapter 3 Review', dueDate: '2026-01-20', package: 'Professional' },
  { id: 2, title: 'Dreams of Tomorrow', author: 'Adichie Ngozi', status: 'cover_design', progress: 45, stage: 'Concept Approval', dueDate: '2026-01-25', package: 'Premium' },
  { id: 3, title: 'Voices of Lagos', author: 'Wole Soyinka III', status: 'typesetting', progress: 80, stage: 'Final Proof', dueDate: '2026-01-18', package: 'Premium' },
  { id: 4, title: 'Sahara Winds', author: 'Buchi Emecheta', status: 'proofreading', progress: 90, stage: 'Final Review', dueDate: '2026-01-22', package: 'Essential' },
  { id: 5, title: 'River Niger Tales', author: 'Ken Saro-Wiwa Jr.', status: 'printing', progress: 95, stage: 'Print Approval', dueDate: '2026-01-28', package: 'Professional' },
];

const recentActivity = [
  { type: 'new_author', title: 'New author registered', description: 'Chinua Achebe Jr. joined the platform', time: '5 min ago', icon: Users, color: 'text-blue-500' },
  { type: 'manuscript_submitted', title: 'Manuscript submitted', description: '"Sahara Winds" submitted for review', time: '12 min ago', icon: FileText, color: 'text-green-500' },
  { type: 'payment_received', title: 'Payment received', description: '₦350,000 for Professional package', time: '25 min ago', icon: CreditCard, color: 'text-purple-500' },
  { type: 'project_completed', title: 'Project completed', description: '"River Niger Tales" published successfully', time: '1 hour ago', icon: CheckCircle, color: 'text-green-500' },
  { type: 'deadline_missed', title: 'Deadline missed', description: 'Cover design approval overdue for "Dreams of Tomorrow"', time: '2 hours ago', icon: AlertCircle, color: 'text-red-500' },
  { type: 'new_message', title: 'New message', description: 'Author inquiry about marketing package', time: '3 hours ago', icon: FileText, color: 'text-orange-500' },
];

const quickActions = [
  { label: 'Add New Author', href: '/admin/users/new', icon: Users, color: 'bg-blue-500' },
  { label: 'Create Project', href: '/admin/projects/new', icon: BookOpen, color: 'bg-green-500' },
  { label: 'Manage Packages', href: '/admin/packages', icon: Package, color: 'bg-purple-500' },
  { label: 'View Reports', href: '/admin/reports', icon: BarChart3, color: 'bg-orange-500' },
  { label: 'LaunchPad', href: '/admin/launchpad', icon: Megaphone, color: 'bg-pink-500' },
  { label: 'Settings', href: '/admin/settings', icon: Settings, color: 'bg-gray-500' },
];

const statusConfig = {
  editing: { label: 'Editing', color: 'bg-blue-500', icon: FileText },
  cover_design: { label: 'Cover Design', color: 'bg-purple', icon: Palette },
  typesetting: { label: 'Typesetting', color: 'bg-orange', icon: FileText },
  proofreading: { label: 'Proofreading', color: 'bg-yellow', icon: AlertCircle },
  printing: { label: 'Printing', color: 'bg-indigo', icon: Clock },
  completed: { label: 'Completed', color: 'bg-green', icon: CheckCircle },
};

function StatCard({ label, value, change, trend, icon: Icon, color, bg }: typeof adminStats[0]) {
  const trendIcon = trend === 'up' ? TrendingUp : TrendingDown;
  const trendColor = trend === 'up' ? 'text-green-500' : 'text-red-500';
  
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            <div className="flex items-center gap-1 mt-1">
              <trendIcon className={cn('h-4 w-4', trendColor)} />
              <span className={cn('text-sm font-medium', trendColor)}>{change}</span>
            </div>
          </div>
          <div className={cn('p-3 rounded-xl', bg)}>
            <Icon className={cn('h-6 w-6', color)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectRow({ project }: { project: typeof recentProjects[0] }) {
  const config = statusConfig[project.status as keyof typeof statusConfig] || statusConfig.editing;
  const Icon = config.icon;

  return (
    <tr className="border-b border-border hover:bg-muted/50">
      <td className="py-4">
        <div className="flex items-center gap-3">
          <div className={cn('p-2 rounded-lg', config.color + '/10')}>
            <Icon className={cn('h-4 w-4', config.color.replace('bg-', 'text-'))} />
          </div>
          <div>
            <p className="font-medium">{project.title}</p>
            <p className="text-sm text-muted-foreground">{project.author}</p>
          </div>
        </div>
      </td>
      <td className="py-4">
        <Badge variant="secondary" className={cn('capitalize', config.color.replace('bg-', 'bg-') + '/10 text-' + config.color.replace('bg-', ''))}>
          {config.label}
        </Badge>
      </td>
      <td className="py-4">
        <div className="w-32">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{project.progress}%</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500" 
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </td>
      <td className="py-4 text-sm text-muted-foreground">{project.stage}</td>
      <td className="py-4 text-sm">{new Date(project.dueDate).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}</td>
      <td className="py-4">
        <Link href={`/admin/projects/${project.id}`} className="text-primary hover:underline text-sm">
          View
        </Link>
      </td>
    </tr>
  );
}

function ActivityItem({ activity }: { activity: typeof recentActivity[0] }) {
  const Icon = activity.icon;
  return (
    <div className="flex items-center gap-4 p-3 hover:bg-muted/50 rounded-lg transition-colors">
      <div className={cn('p-2 rounded-lg', activity.color, 'bg-current/10')}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{activity.title}</p>
        <p className="text-xs text-muted-foreground">{activity.description}</p>
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
    </div>
  );
}

function QuickActionButton({ label, href, icon: Icon, color }: typeof quickActions[0]) {
  return (
    <Link href={href}>
      <Button variant="outline" className="w-full justify-start gap-3 h-12">
        <div className={cn('p-2 rounded-lg', color)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <span>{label}</span>
        <ArrowRight className="ml-auto h-4 w-4" />
      </Button>
    </Link>
  );
}

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="heading-1">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Platform overview and management</p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Author
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {adminStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Projects & Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Projects */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Projects</CardTitle>
              <Link href="/admin/projects" className="text-sm text-primary hover:underline">
                View all
                <ArrowRight className="h-4 w-4 inline ml-1" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Project</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Progress</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Current Stage</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Due Date</th>
                      <th className="py-3 px-4 text-left text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentProjects.map((project) => (
                      <ProjectRow key={project.id} project={project} />
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Link href="/admin/activity" className="text-sm text-primary hover:underline">
                View all
                <ArrowRight className="h-4 w-4 inline ml-1" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {recentActivity.map((activity, index) => (
                  <ActivityItem key={index} activity={activity} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action) => (
                <QuickActionButton key={action.label} {...action} />
              ))}
            </CardContent>
          </Card>

          {/* Revenue Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">This Month</p>
                    <p className="text-xs text-muted-foreground">vs last month</p>
                  </div>
                </div>
                <span className="text-xl font-bold">₦12.4M</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Pending Payouts</p>
                    <p className="text-xs text-muted-foreground">Author royalties</p>
                  </div>
                </div>
                <span className="text-xl font-bold text-blue-500">₦2.1M</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <Package className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Package Sales</p>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </div>
                </div>
                <span className="text-xl font-bold text-purple-500">47</span>
              </div>
              <Link href="/admin/reports" className="block text-center text-sm text-primary hover:underline">
                View detailed reports →
              </Link>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: 'API Services', status: 'operational' },
                { label: 'Database', status: 'operational' },
                { label: 'Storage', status: 'operational' },
                { label: 'Email Service', status: 'degraded' },
                { label: 'Realtime', status: 'operational' },
                { label: 'Payments (Paystack)', status: 'operational' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm">{item.label}</span>
                  <Badge variant={item.status === 'operational' ? 'success' : 'warning'}>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}