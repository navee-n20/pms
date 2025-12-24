import { useState } from "react";
import { Plus, Edit, Trash2, CheckCircle2, Circle, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { USERS, PROJECTS } from "@/lib/mockData";

interface Task {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  assignedMembers: string[];
  subtasks: Subtask[];
  projectId: string;
}

interface Subtask {
  id: string;
  title: string;
  isCompleted: boolean;
  assignedMember?: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "task1",
      title: "Design Homepage",
      description: "Create mockups and design for homepage",
      startDate: "2025-01-10",
      endDate: "2025-01-20",
      status: "completed",
      priority: "high",
      assignedMembers: ["u4"],
      projectId: "p1",
      subtasks: [
        { id: "st1", title: "Create wireframes", isCompleted: true, assignedMember: "u4" },
        { id: "st2", title: "Design mockups", isCompleted: true, assignedMember: "u4" },
      ]
    }
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [newSubtasks, setNewSubtasks] = useState<Subtask[]>([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "pending" as const,
    priority: "medium" as const,
    assignedMembers: [] as string[],
    projectId: "p1"
  });

  const handleAddTask = () => {
    if (!newTask.title || !newTask.startDate || !newTask.endDate) return;
    
    const task: Task = {
      id: `task${tasks.length + 1}`,
      ...newTask,
      subtasks: newSubtasks
    };
    
    setTasks([...tasks, task]);
    setNewTask({ title: "", description: "", startDate: "", endDate: "", status: "pending", priority: "medium", assignedMembers: [], projectId: "p1" });
    setNewSubtasks([]);
    setOpenDialog(false);
  };

  const handleUpdateTask = () => {
    if (!editingTask) return;
    setTasks(tasks.map(t => t.id === editingTask.id ? { ...editingTask, subtasks: newSubtasks } : t));
    setEditingTask(null);
    setNewSubtasks([]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleAddSubtask = () => {
    const newSubtask: Subtask = {
      id: `st${Date.now()}`,
      title: "",
      isCompleted: false
    };
    setNewSubtasks([...newSubtasks, newSubtask]);
  };

  const handleRemoveSubtask = (id: string) => {
    setNewSubtasks(newSubtasks.filter(st => st.id !== id));
  };

  const handleSubtaskChange = (id: string, field: keyof Subtask, value: any) => {
    setNewSubtasks(newSubtasks.map(st => st.id === id ? { ...st, [field]: value } : st));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      default: return "bg-green-100 text-green-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Tasks</h1>
          <p className="text-muted-foreground mt-1">Manage project tasks and subtasks.</p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
              <DialogDescription>Add a new task with subtasks and team members.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Task Name</Label>
                <Input id="title" placeholder="Task title" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Task description" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input type="date" id="startDate" value={newTask.startDate} onChange={(e) => setNewTask({ ...newTask, startDate: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input type="date" id="endDate" value={newTask.endDate} onChange={(e) => setNewTask({ ...newTask, endDate: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={newTask.status} onValueChange={(val: any) => setNewTask({ ...newTask, status: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={newTask.priority} onValueChange={(val: any) => setNewTask({ ...newTask, priority: val })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="project">Project</Label>
                <Select value={newTask.projectId} onValueChange={(val) => setNewTask({ ...newTask, projectId: val })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {PROJECTS.map(p => <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Subtasks</Label>
                  <Button type="button" variant="outline" size="sm" onClick={handleAddSubtask}>
                    <Plus className="h-3 w-3 mr-1" /> Add Subtask
                  </Button>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {newSubtasks.map(subtask => (
                    <div key={subtask.id} className="flex gap-2">
                      <Input 
                        placeholder="Subtask title" 
                        value={subtask.title}
                        onChange={(e) => handleSubtaskChange(subtask.id, 'title', e.target.value)}
                        className="flex-1"
                      />
                      <Select value={subtask.assignedMember || ""} onValueChange={(val) => handleSubtaskChange(subtask.id, 'assignedMember', val)}>
                        <SelectTrigger className="w-40"><SelectValue placeholder="Assign to..." /></SelectTrigger>
                        <SelectContent>
                          {USERS.map(u => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveSubtask(subtask.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setOpenDialog(false); setNewSubtasks([]); }}>Cancel</Button>
              <Button onClick={handleAddTask}>Create Task</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <Card key={task.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                      className="p-1 hover:bg-muted rounded"
                    >
                      {task.status === "completed" ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                    <div className="flex-1">
                      <CardTitle className={task.status === "completed" ? "line-through text-muted-foreground" : ""}>
                        {task.title}
                      </CardTitle>
                      <div className="flex gap-2 mt-2">
                        <Badge className={getStatusColor(task.status)}>{task.status}</Badge>
                        <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Dialog open={editingTask?.id === task.id} onOpenChange={(open) => !open && setEditingTask(null)}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={() => { setEditingTask(task); setNewSubtasks(task.subtasks); }}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Edit Task</DialogTitle>
                      </DialogHeader>
                      {editingTask && (
                        <div className="space-y-4">
                          <div>
                            <Label>Task Name</Label>
                            <Input value={editingTask.title} onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })} />
                          </div>
                          <div>
                            <Label>Description</Label>
                            <Textarea value={editingTask.description} onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })} />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Status</Label>
                              <Select value={editingTask.status} onValueChange={(val: any) => setEditingTask({ ...editingTask, status: val })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">Pending</SelectItem>
                                  <SelectItem value="in-progress">In Progress</SelectItem>
                                  <SelectItem value="completed">Completed</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Priority</Label>
                              <Select value={editingTask.priority} onValueChange={(val: any) => setEditingTask({ ...editingTask, priority: val })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="low">Low</SelectItem>
                                  <SelectItem value="medium">Medium</SelectItem>
                                  <SelectItem value="high">High</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <Label>Subtasks</Label>
                              <Button type="button" variant="outline" size="sm" onClick={handleAddSubtask}>
                                <Plus className="h-3 w-3 mr-1" /> Add Subtask
                              </Button>
                            </div>
                            <div className="space-y-2 max-h-48 overflow-y-auto">
                              {newSubtasks.map(subtask => (
                                <div key={subtask.id} className="flex gap-2">
                                  <Input 
                                    placeholder="Subtask title" 
                                    value={subtask.title}
                                    onChange={(e) => handleSubtaskChange(subtask.id, 'title', e.target.value)}
                                    className="flex-1"
                                  />
                                  <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveSubtask(subtask.id)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setEditingTask(null)}>Cancel</Button>
                        <Button onClick={handleUpdateTask}>Save Changes</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteTask(task.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {expandedTask === task.id && (
              <CardContent className="space-y-4 pt-0 border-t">
                <p className="text-muted-foreground">{task.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{task.startDate} to {task.endDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{task.assignedMembers.length} member(s) assigned</span>
                  </div>
                </div>

                {task.subtasks.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-semibold text-sm">Subtasks:</p>
                    {task.subtasks.map(subtask => (
                      <div key={subtask.id} className="flex items-center gap-2 text-sm p-2 bg-muted rounded">
                        {subtask.isCompleted ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <Circle className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className={subtask.isCompleted ? "line-through text-muted-foreground" : ""}>
                          {subtask.title}
                        </span>
                        {subtask.assignedMember && (
                          <span className="text-xs text-muted-foreground ml-auto">
                            {USERS.find(u => u.id === subtask.assignedMember)?.name}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
