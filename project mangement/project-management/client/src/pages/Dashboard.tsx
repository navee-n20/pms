import { useState } from "react";
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Flag, 
  Layers, 
  MoreHorizontal,
  ChevronDown,
  Download,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROJECTS, USERS, MOCK_ISSUES } from "@/lib/mockData";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { downloadAsJSON } from "@/lib/pdfExport";

export default function Dashboard() {
  const [expandedSections, setExpandedSections] = useState({ analytics: true, projects: true });
  const [newProjectDialog, setNewProjectDialog] = useState(false);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "open" as const,
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCreateProject = () => {
    if (!newProject.title || !newProject.startDate || !newProject.endDate) return;
    
    const project = {
      id: `p${PROJECTS.length + 1}`,
      ...newProject,
      progress: 0,
      team: ['u1'],
      milestones: []
    };
    
    // In a real app, this would be saved to the backend
    console.log("New project:", project);
    setNewProject({ title: "", description: "", startDate: "", endDate: "", status: "open" });
    setNewProjectDialog(false);
  };
  // Calculated stats from mock data
  const totalTasks = PROJECTS.reduce((acc, p) => 
    acc + p.milestones.reduce((mAcc, m) => 
      mAcc + m.taskLists.reduce((tlAcc, tl) => tlAcc + tl.tasks.length, 0), 0), 0);
      
  const completedTasks = PROJECTS.reduce((acc, p) => 
    acc + p.milestones.reduce((mAcc, m) => 
      mAcc + m.taskLists.reduce((tlAcc, tl) => 
        tlAcc + tl.tasks.filter(t => t.status === 'closed').length, 0), 0), 0);

  const openIssues = MOCK_ISSUES.filter(i => i.status === 'open').length;
  const completedIssues = MOCK_ISSUES.filter(i => i.status === 'closed').length;

  const pieData = [
    { name: 'Completed', value: completedTasks, color: 'hsl(var(--chart-2))' },
    { name: 'In Progress', value: totalTasks - completedTasks, color: 'hsl(var(--chart-1))' },
  ];

  const barData = [
    { name: 'Mon', tasks: 4, issues: 2 },
    { name: 'Tue', tasks: 3, issues: 1 },
    { name: 'Wed', tasks: 7, issues: 0 },
    { name: 'Thu', tasks: 5, issues: 3 },
    { name: 'Fri', tasks: 6, issues: 1 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => downloadAsJSON(PROJECTS, "projects-report")}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Dialog open={newProjectDialog} onOpenChange={setNewProjectDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Project</DialogTitle>
                <DialogDescription>Add a new project with team members.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Project Name</Label>
                  <Input id="title" placeholder="Project name" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Project description" value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input type="date" id="startDate" value={newProject.startDate} onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="endDate">End Date</Label>
                    <Input type="date" id="endDate" value={newProject.endDate} onChange={(e) => setNewProject({ ...newProject, endDate: e.target.value })} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={newProject.status} onValueChange={(val: any) => setNewProject({ ...newProject, status: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setNewProjectDialog(false)}>Cancel</Button>
                <Button onClick={handleCreateProject}>Create Project</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{PROJECTS.length}</div>
            <p className="text-xs text-muted-foreground">+1 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Task Completion</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round((completedTasks / totalTasks) * 100)}%</div>
            <p className="text-xs text-muted-foreground">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openIssues}</div>
            <p className="text-xs text-muted-foreground">
              {completedIssues} resolved this week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Milestones</CardTitle>
            <Flag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Due within 7 days</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3 cursor-pointer flex flex-row items-center justify-between space-y-0" onClick={() => toggleSection('analytics')}>
          <div>
            <CardTitle>Analytics</CardTitle>
            <CardDescription>Performance overview and metrics</CardDescription>
          </div>
          <ChevronDown className={`h-5 w-5 transition-transform ${expandedSections.analytics ? '' : '-rotate-90'}`} />
        </CardHeader>
        {expandedSections.analytics && (
          <CardContent className="pt-0">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-4">
                <h4 className="font-semibold text-sm">Activity Overview</h4>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--popover))' }} />
                      <Bar dataKey="tasks" name="Tasks" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="issues" name="Issues" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold text-sm">Task Distribution</h4>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value">
                        {pieData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--popover))' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader className="pb-3 cursor-pointer flex flex-row items-center justify-between space-y-0" onClick={() => toggleSection('projects')}>
          <div>
            <CardTitle>Projects Overview</CardTitle>
            <CardDescription>All projects and their statuses</CardDescription>
          </div>
          <ChevronDown className={`h-5 w-5 transition-transform ${expandedSections.projects ? '' : '-rotate-90'}`} />
        </CardHeader>
        {expandedSections.projects && (
          <CardContent className="pt-0">
            <div className="space-y-4">
              {PROJECTS.map((project) => {
                const statusColor = {
                  'open': 'bg-orange-100 text-orange-800',
                  'in-progress': 'bg-blue-100 text-blue-800',
                  'closed': 'bg-green-100 text-green-800'
                }[project.status] || 'bg-gray-100 text-gray-800';

                return (
                  <div key={project.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold">{project.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                      </div>
                      <Badge className={statusColor}>{project.status}</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Progress</p>
                        <div className="mt-1 space-y-1">
                          <Progress value={project.progress} className="h-2" />
                          <p className="font-semibold">{project.progress}%</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Timeline</p>
                        <p className="font-semibold mt-1">{project.startDate} to {project.endDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Team</p>
                        <div className="flex gap-1 mt-1">
                          {project.team.slice(0, 3).map(memberId => {
                            const member = USERS.find(u => u.id === memberId);
                            return (
                              <Avatar key={memberId} className="h-6 w-6">
                                <AvatarImage src={member?.avatar} alt={member?.name} />
                                <AvatarFallback>{member?.name?.charAt(0)}</AvatarFallback>
                              </Avatar>
                            );
                          })}
                          {project.team.length > 3 && (
                            <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">
                              +{project.team.length - 3}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Issues</CardTitle>
            <CardDescription>Latest reported problems</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_ISSUES.slice(0, 5).map((issue) => {
                const reporter = USERS.find(u => u.id === issue.reporter);
                return (
                  <div key={issue.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                        issue.severity === 'critical' ? 'bg-red-50 text-red-600 border-red-200' :
                        issue.severity === 'medium' ? 'bg-orange-50 text-orange-600 border-orange-200' :
                        'bg-blue-50 text-blue-600 border-blue-200'
                      }`}>
                        <AlertCircle className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">{issue.title}</p>
                        <p className="text-xs text-muted-foreground">
                          Reported by {reporter?.name}
                        </p>
                      </div>
                    </div>
                    <Badge variant={issue.status === 'open' ? 'destructive' : 'secondary'}>
                      {issue.status}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My Tasks</CardTitle>
            <CardDescription>Assigned to you</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
               {PROJECTS[0]?.milestones[0]?.taskLists[0]?.tasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                       <div className="h-2 w-2 rounded-full bg-primary" />
                       <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">{task.title}</p>
                          <div className="flex items-center gap-2">
                             <Clock className="h-3 w-3 text-muted-foreground" />
                             <span className="text-xs text-muted-foreground">Due {task.dueDate}</span>
                          </div>
                       </div>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                       <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
               ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
