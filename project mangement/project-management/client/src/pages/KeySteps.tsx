import { useState } from "react";
import { Plus, Edit, Trash2, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PROJECTS } from "@/lib/mockData";
import { Progress } from "@/components/ui/progress";

interface KeyStep {
  id: string;
  projectId: string;
  title: string;
  description: string;
  phase: number;
  status: "pending" | "in-progress" | "completed";
  startDate: string;
  endDate: string;
}

export default function KeySteps() {
  const [keySteps, setKeySteps] = useState<KeyStep[]>([
    {
      id: "ks1",
      projectId: "p1",
      title: "Phase 1: Design",
      description: "Complete all design mockups and wireframes",
      phase: 1,
      status: "completed",
      startDate: "2025-01-01",
      endDate: "2025-01-15"
    },
    {
      id: "ks2",
      projectId: "p1",
      title: "Phase 2: Development",
      description: "Frontend and backend development",
      phase: 2,
      status: "in-progress",
      startDate: "2025-01-15",
      endDate: "2025-02-28"
    },
    {
      id: "ks3",
      projectId: "p1",
      title: "Phase 3: Testing & QA",
      description: "Testing, QA, and bug fixes",
      phase: 3,
      status: "pending",
      startDate: "2025-02-28",
      endDate: "2025-03-15"
    }
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [newStep, setNewStep] = useState({
    title: "",
    description: "",
    phase: "1",
    status: "pending" as const,
    startDate: "",
    endDate: "",
    projectId: "p1"
  });

  const handleAddStep = () => {
    if (!newStep.title || !newStep.startDate || !newStep.endDate) return;
    
    const step: KeyStep = {
      id: `ks${keySteps.length + 1}`,
      projectId: newStep.projectId,
      title: newStep.title,
      description: newStep.description,
      phase: parseInt(newStep.phase),
      status: newStep.status,
      startDate: newStep.startDate,
      endDate: newStep.endDate
    };
    
    setKeySteps([...keySteps, step]);
    setNewStep({ title: "", description: "", phase: "1", status: "pending", startDate: "", endDate: "", projectId: "p1" });
    setOpenDialog(false);
  };

  const handleDeleteStep = (id: string) => {
    setKeySteps(keySteps.filter(s => s.id !== id));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case "in-progress": return <Clock className="h-5 w-5 text-blue-600" />;
      default: return <AlertCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const completedSteps = keySteps.filter(s => s.status === "completed").length;
  const progressPercent = (completedSteps / keySteps.length) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Key Steps</h1>
          <p className="text-muted-foreground mt-1">Manage project phases and milestones.</p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Key Step
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Key Step</DialogTitle>
              <DialogDescription>Add a new phase or milestone to your project.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Step Title</Label>
                <Input id="title" placeholder="Phase title" value={newStep.title} onChange={(e) => setNewStep({ ...newStep, title: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Step description" value={newStep.description} onChange={(e) => setNewStep({ ...newStep, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phase">Phase Number</Label>
                  <Input type="number" id="phase" min="1" value={newStep.phase} onChange={(e) => setNewStep({ ...newStep, phase: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={newStep.status} onValueChange={(val: any) => setNewStep({ ...newStep, status: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input type="date" id="startDate" value={newStep.startDate} onChange={(e) => setNewStep({ ...newStep, startDate: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input type="date" id="endDate" value={newStep.endDate} onChange={(e) => setNewStep({ ...newStep, endDate: e.target.value })} />
                </div>
              </div>
              <div>
                <Label htmlFor="project">Project</Label>
                <Select value={newStep.projectId} onValueChange={(val) => setNewStep({ ...newStep, projectId: val })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {PROJECTS.map(p => <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button onClick={handleAddStep}>Create Step</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
          <CardDescription>{completedSteps} of {keySteps.length} phases completed</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Progress value={progressPercent} className="h-2" />
          <p className="text-sm text-muted-foreground">{Math.round(progressPercent)}% complete</p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {keySteps.sort((a, b) => a.phase - b.phase).map((step) => (
          <Card key={step.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-muted">
                    {getStatusIcon(step.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Phase {step.phase}</Badge>
                      <CardTitle>{step.title}</CardTitle>
                    </div>
                    <Badge className={`mt-2 ${getStatusColor(step.status)}`}>{step.status}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteStep(step.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-muted-foreground">{step.description}</p>
              <div className="text-sm text-muted-foreground">
                {step.startDate} to {step.endDate}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
