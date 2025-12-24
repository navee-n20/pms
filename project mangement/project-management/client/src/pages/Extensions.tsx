import { 
  Github, 
  Slack, 
  Figma, 
  Mail, 
  Trello, 
  Database, 
  Cloud,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const EXTENSIONS = [
  {
    id: 'github',
    name: 'GitHub',
    description: 'Link commits and pull requests to your tasks automatically.',
    icon: Github,
    connected: true,
    category: 'Development'
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Receive notifications and update tasks directly from Slack channels.',
    icon: Slack,
    connected: true,
    category: 'Communication'
  },
  {
    id: 'figma',
    name: 'Figma',
    description: 'Embed designs and prototypes directly into your task descriptions.',
    icon: Figma,
    connected: false,
    category: 'Design'
  },
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Turn emails into actionable tasks with a single click.',
    icon: Mail,
    connected: false,
    category: 'Communication'
  },
  {
    id: 'trello',
    name: 'Trello Import',
    description: 'One-time import tool to bring your Trello boards into Knockturn.',
    icon: Trello,
    connected: false,
    category: 'Import'
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    description: 'Sync your database schema changes with project milestones.',
    icon: Database,
    connected: false,
    category: 'Development'
  },
  {
    id: 'aws',
    name: 'AWS DevOps',
    description: 'Trigger deployment pipelines when milestones are completed.',
    icon: Cloud,
    connected: false,
    category: 'DevOps'
  }
];

export default function Extensions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Extensions</h1>
          <p className="text-muted-foreground mt-1">Supercharge your workflow with integrations.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EXTENSIONS.map((ext) => (
          <Card key={ext.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                 <div className="p-3 bg-muted rounded-lg">
                    <ext.icon className="h-6 w-6 text-foreground" />
                 </div>
                 {ext.connected && (
                    <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                       <Check className="mr-1 h-3 w-3" />
                       Connected
                    </Badge>
                 )}
              </div>
              <CardTitle className="mt-4">{ext.name}</CardTitle>
              <CardDescription>{ext.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
               <Badge variant="secondary" className="text-xs">{ext.category}</Badge>
            </CardContent>
            <CardFooter>
               {ext.connected ? (
                  <Button variant="outline" className="w-full">Manage</Button>
               ) : (
                  <Button className="w-full">Connect</Button>
               )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
