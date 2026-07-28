'use client';

import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  BookOpen, 
  CreditCard, 
  Rocket, 
  MessageSquare, 
  Bell, 
  ArrowRight, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Plus,
  Calendar,
  DollarSign
} from 'lucide-react';
import Link from 'next/link';
import { useSession } from '@/hooks/auth/use-auth';

const stats = [
  { label: 'Manuscripts', value: '3', change: '+1 this month', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Active Projects', value: '2', change: '1 in editing', icon: BookOpen, color: 'text-green-500', bg: 'bg-green-500/10' },
  { label: 'Total Invested', value: '₦450,000', change: '₦150,000 pending', icon: CreditCard, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'LaunchPad Progress', value: '12/24', change: '50% complete', icon: Rocket, color: 'text-orange-500', bg: 'bg-orange-500/10' },
];

const recentProjects = [
  {
    id: '1',
    title: 'The Last Chapter',
    status: 'editing',
    progress: 65,
    stage: 'Content Editing',
    dueDate: '2026-02-15',
    cover: '/images/covers/last-chapter.jpg',
  },
  {
    id: '2',
    title: 'Dreams of Tomorrow',
    status: 'cover_design',
    progress: 30,
    stage: 'Cover Design',
    dueDate: '2026-03-01',
    cover: '/images/covers/dreams.jpg',
  },
];

const recentActivity = [
  { type: 'manuscript_submitted', title: 'Manuscript submitted', description: '"The Last Chapter" submitted for review', time: '2 hours ago', icon: FileText, color: 'text-blue-500' },
  { type: 'payment_received', title: 'Payment confirmed', description: '₦150,000 received for Professional package', time: '1 day ago', icon: CreditCard, color: 'text-green-500' },
  { type: 'stage_changed', title: 'Progress update', description: '"Dreams of Tomorrow" moved to Cover Design', time: '3 days ago', icon: BookOpen, color: 'text-purple-500' },
  { type: 'message_received', title: 'New message', description: 'Editor Sarah left feedback on Chapter 3', time: '5 days ago', icon: MessageSquare, color: 'text-orange-500' },
];

const quickActions = [
  { label: 'Submit Manuscript', href: '/author/manuscripts/new', icon: FileText, color: 'bg-blue-500' },
  { label: 'View Publishing', href: '/author/publishing', icon: BookOpen, color: 'bg-green-500' },
  { label: 'Make Payment', href: '/author/payments', icon: CreditCard, color: 'bg-purple-500' },
  { label: 'LaunchPad Tasks', href: '/author/launchpad', icon: Rocket, color: 'bg-orange-500' },
  { label: 'Messages', href: '/author/messages', icon: MessageSquare, color: 'bg-indigo-500' },
  { label: 'Settings', href: '/author/settings', icon: Settings, color: 'bg-gray-500' },
];

function StatCard({ label, value, change, icon: Icon, color, bg }: typeof stats[0]) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            <p className="text-sm text-muted-foreground mt-1">{change}</p>
          </div>
          <div className={cn('p-3 rounded-xl', bg)}>
            <Icon className={cn('h-6 w-6', color)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectCard({ project }: { project: typeof recentProjects[0] }) {
  const statusConfig = {
    editing: { label: 'Editing', color: 'bg-blue-500', icon: FileText },
    cover_design: { label: 'Cover Design', color: 'bg-purple-500', icon: Palette },
    typesetting: { label: 'Typesetting', color: 'bg-orange-500', icon: FileText },
    proofreading: { label: 'Proofreading', color: 'bg-yellow-500', icon: AlertCircle },
    printing: { label: 'Printing', color: 'bg-indigo-500', icon: Clock },
    completed: { label: 'Completed', color: 'bg-green-500', icon: CheckCircle },
  };

  const config = statusConfig[project.status as keyof typeof statusConfig] || statusConfig.editing;
  const Icon = config.icon;

  return (
    <Link href={`/author/publishing/${project.id}`} className="group block">
      <Card className="hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="relative w-20 h-28 flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted/50 rounded-lg" />
              <div className={cn('absolute inset-0 flex items-center justify-center', config.color + '/20 rounded-lg')}>
                <Icon className={cn('h-6 w-6', config.color.replace('bg-', 'text-'))} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-semibold truncate group-hover:text-primary transition-colors">{project.title}</h3>
                <Badge variant="secondary" className={cn('capitalize', config.color + '/10 text-' + config.color.replace('bg-', ''))}>
                  {config.label}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{project.stage}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500 group-hover:w-full" 
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-3">
                <Calendar className="h-3 w-3" />
                <span>Due: {new Date(project.dueDate).toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function ActivityItem({ activity }: { activity: typeof recentActivity[0] }) {
  const Icon = activity.icon;
  return (
    <Link href="#" className="flex items-center gap-4 p-3 hover:bg-muted/50 rounded-lg transition-colors">
      <div className={cn('p-2 rounded-lg', activity.color, 'bg-current/10')}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{activity.title}</p>
        <p className="text-xs text-muted-foreground">{activity.description}</p>
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
    </Link>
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

export function AuthorDashboard() {
  const { data: session } = useSession();

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="heading-1">Welcome back, {session?.user?.user_metadata?.full_name?.split(' ')[0] || 'Author'}</h1>
          <p className="text-muted-foreground mt-1">Here's an overview of your publishing journey</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Manuscript
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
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
              <CardTitle>Your Publishing Projects</CardTitle>
              <Link href="/author/publishing" className="text-sm text-primary hover:underline">
                View all
                <ArrowRight className="h-4 w-4 inline ml-1" />
              </Link>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {recentProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
                {recentProjects.length < 2 && (
                  <Link href="/author/manuscripts/new" className="col-span-2">
                    <Card className="border-dashed border-2 border-border hover:border-primary/50 transition-colors">
                      <CardContent className="p-12 text-center">
                        <Plus className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="font-semibold mb-2">Start a New Project</h3>
                        <p className="text-muted-foreground mb-4">Submit your manuscript and begin your publishing journey</p>
                        <Button variant="outline">Submit Manuscript</Button>
                      </CardContent>
                    </Card>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Link href="/author/notifications" className="text-sm text-primary hover:underline">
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

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentProjects.map((project) => (
                <Link key={project.id} href={`/author/publishing/${project.id}`} className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Calendar className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{project.title}</p>
                      <p className="text-xs text-muted-foreground">{project.stage}</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-primary">
                    {Math.ceil((new Date(project.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days
                  </span>
                </Link>
              ))}
              <Link href="/author/publishing" className="block text-center text-sm text-primary hover:underline py-2">
                View all deadlines →
              </Link>
            </CardContent>
          </Card>

          {/* Payment Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Paid This Year</p>
                    <p className="text-xs text-muted-foreground">Total investments</p>
                  </div>
                </div>
                <span className="text-lg font-bold">₦450,000</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-500/10 rounded-lg">
                    <Clock className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Pending</p>
                    <p className="text-xs text-muted-foreground">Awaiting confirmation</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-yellow-500">₦150,000</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <DollarSign className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Next Payment Due</p>
                    <p className="text-xs text-muted-foreground">Professional Package</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-purple-500">₦200,000</span>
              </div>
              <Link href="/author/payments" className="block text-center text-sm text-primary hover:underline">
                Manage payments →
              </Link>
            </CardContent>
          </Card>

          {/* LaunchPad Progress */}
          <Card>
            <CardHeader>
              <CardTitle>LaunchPad Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Marketing Tasks</span>
                    <span className="text-muted-foreground">12/24 completed</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: '50%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Social Media Posts</span>
                    <span className="text-muted-foreground">8/15 scheduled</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '53%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Press Coverage</span>
                    <span className="text-muted-foreground">3/10 secured</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: '30%' }} />
                  </div>
                </div>
                <Link href="/author/launchpad" className="block text-center text-sm text-primary hover:underline">
                  View LaunchPad →
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}