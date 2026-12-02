import { useState } from "react";
import {
  ArrowRightIcon,
  BellIcon,
  CheckIcon,
  CircleAlertIcon,
  CreditCardIcon,
  InfoIcon,
  LifeBuoyIcon,
  LogOutIcon,
  Layers3Icon,
  MoreHorizontalIcon,
  PlusIcon,
  SettingsIcon,
  SparklesIcon,
  Trash2Icon,
  UserIcon,
  ZapIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const features = [
  {
    title: "Simple by default",
    description: "A small, focused foundation with no unnecessary moving parts.",
    tag: "Base",
    icon: SparklesIcon,
  },
  {
    title: "Built to move",
    description: "TypeScript and Vite keep the feedback loop fast from day one.",
    tag: "Fast",
    icon: ZapIcon,
  },
  {
    title: "Yours to shape",
    description: "Composable shadcn components you can edit instead of wrapping.",
    tag: "Yours",
    icon: Layers3Icon,
  },
];

const team = [
  {
    name: "Sarah Chen",
    email: "sarah@jean.dev",
    initials: "SC",
    role: "Admin",
    status: "Active",
    progress: 92,
    avatar: "https://github.com/shadcn.png",
  },
  {
    name: "Jorge Rezik",
    email: "jorge@jean.dev",
    initials: "JR",
    role: "Editor",
    status: "Active",
    progress: 78,
    avatar: "https://github.com/jorgezreik.png",
  },
  {
    name: "Pranathi P.",
    email: "pranathi@jean.dev",
    initials: "PP",
    role: "Viewer",
    status: "Invited",
    progress: 34,
    avatar: "https://github.com/pranathip.png",
  },
];

const faqs = [
  {
    question: "Can I edit these components?",
    answer:
      "Yes. Every component lives in src/components/ui, so you can change the source directly.",
  },
  {
    question: "Do the controls work?",
    answer:
      "They do. The toggles, selects, sliders, tabs, dialogs, and menus are all live.",
  },
  {
    question: "Is this a design system?",
    answer:
      "It is a practical showcase: common components composed into familiar product patterns.",
  },
];

function App() {
  const [notifications, setNotifications] = useState(true);
  const [digest, setDigest] = useState(false);
  const [plan, setPlan] = useState("pro");
  const [density, setDensity] = useState("comfortable");
  const [volume, setVolume] = useState([68]);

  return (
    <TooltipProvider>
      <div className="min-h-screen">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <a href="#get-started" className="text-base font-semibold tracking-tight">
            jean
          </a>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
            <a href="#components" className="hover:text-foreground">
              Components
            </a>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="About this page">
                  <InfoIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Every control on this page is interactive.</TooltipContent>
            </Tooltip>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="outline">
                  Menu
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My account</DropdownMenuLabel>
                  <DropdownMenuItem>
                    <UserIcon /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CreditCardIcon /> Billing
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <SettingsIcon /> Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <BellIcon /> Notifications
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <LifeBuoyIcon /> Support
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive">
                    <LogOutIcon /> Log out
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </header>

        <Separator />

        <main>
          <section
            id="get-started"
            className="mx-auto max-w-6xl px-6 pb-20 pt-20 text-center sm:pt-28"
          >
            <Badge variant="secondary" className="mb-6">
              A shadcn component showcase
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              A quiet place to build something excellent.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Clean defaults, thoughtful details, and just enough structure to
              get moving. Here is what that looks like with a fuller component
              set.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" asChild>
                <a href="#components">
                  Explore the components <ArrowRightIcon data-icon="inline-end" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#features">See the foundations</a>
              </Button>
            </div>
            <div className="mt-12 flex flex-col items-center justify-center gap-4">
              <AvatarGroup>
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" alt="Sarah Chen" />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarImage src="https://github.com/jorgezreik.png" alt="Jorge Rezik" />
                  <AvatarFallback>JR</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarImage src="https://github.com/pranathip.png" alt="Pranathi P." />
                  <AvatarFallback>PP</AvatarFallback>
                </Avatar>
                <AvatarGroupCount>+12</AvatarGroupCount>
              </AvatarGroup>
              <p className="text-sm text-muted-foreground">
                Built with components you own.
              </p>
            </div>
          </section>

          <Separator />

          <section id="features" className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-col gap-3">
              <Badge variant="outline" className="w-fit">
                Foundations
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance">
                Everything you need, nothing you don&apos;t.
              </h2>
              <p className="max-w-2xl text-muted-foreground">
                Cards, badges, and buttons carry the basics. The details are
                yours to adjust.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title}>
                    <CardHeader>
                      <CardAction>
                        <Badge variant="secondary">{feature.tag}</Badge>
                      </CardAction>
                      <div className="flex size-9 items-center justify-center rounded-md bg-muted">
                        <Icon />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckIcon /> Ready to compose
                    </CardContent>
                    <CardFooter>
                      <Button variant="ghost" size="sm" asChild>
                        <a href="#components">
                          Explore <ArrowRightIcon data-icon="inline-end" />
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </section>

          <Separator />

          <section id="components" className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-col gap-3">
              <Badge variant="secondary" className="w-fit">
                Live showcase
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight text-balance">
                Components in context.
              </h2>
              <p className="max-w-2xl text-muted-foreground">
                Switch between controls, data, and feedback states to see how
                the pieces work together.
              </p>
            </div>

            <Tabs defaultValue="controls" className="mt-10">
              <TabsList>
                <TabsTrigger value="controls">Controls</TabsTrigger>
                <TabsTrigger value="data">Data</TabsTrigger>
                <TabsTrigger value="feedback">Feedback</TabsTrigger>
              </TabsList>

              <TabsContent
                value="controls"
                className="mt-6 grid gap-4 lg:grid-cols-2"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Preferences</CardTitle>
                    <CardDescription>
                      Switches, checkboxes, radios, and sliders in one place.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-6">
                    <FieldSet>
                      <FieldLegend variant="label">Notifications</FieldLegend>
                      <FieldDescription>
                        Choose what lands in your inbox.
                      </FieldDescription>
                      <FieldGroup className="gap-4">
                        <Field orientation="horizontal">
                          <Switch
                            id="notifications"
                            checked={notifications}
                            onCheckedChange={setNotifications}
                          />
                          <FieldContent>
                            <FieldLabel htmlFor="notifications">
                              Product updates
                            </FieldLabel>
                            <FieldDescription>
                              Short notes about new components.
                            </FieldDescription>
                          </FieldContent>
                        </Field>
                        <Field orientation="horizontal">
                          <Checkbox
                            id="digest"
                            checked={digest}
                            onCheckedChange={(value) => setDigest(value === true)}
                          />
                          <FieldContent>
                            <FieldLabel htmlFor="digest">Weekly digest</FieldLabel>
                            <FieldDescription>
                              A Monday summary of your workspace.
                            </FieldDescription>
                          </FieldContent>
                        </Field>
                      </FieldGroup>
                    </FieldSet>

                    <Separator />

                    <FieldSet>
                      <FieldLegend variant="label">Plan</FieldLegend>
                      <FieldDescription>Pick the pace that fits you.</FieldDescription>
                      <RadioGroup value={plan} onValueChange={setPlan}>
                        <Field orientation="horizontal">
                          <RadioGroupItem value="starter" id="plan-starter" />
                          <FieldLabel htmlFor="plan-starter" className="font-normal">
                            Starter
                          </FieldLabel>
                        </Field>
                        <Field orientation="horizontal">
                          <RadioGroupItem value="pro" id="plan-pro" />
                          <FieldLabel htmlFor="plan-pro" className="font-normal">
                            Pro
                          </FieldLabel>
                        </Field>
                        <Field orientation="horizontal">
                          <RadioGroupItem value="team" id="plan-team" />
                          <FieldLabel htmlFor="plan-team" className="font-normal">
                            Team
                          </FieldLabel>
                        </Field>
                      </RadioGroup>
                    </FieldSet>

                    <Separator />

                    <Field>
                      <div className="flex items-center justify-between gap-4">
                        <FieldLabel htmlFor="volume">Volume</FieldLabel>
                        <span className="text-sm text-muted-foreground">
                          {volume[0]}%
                        </span>
                      </div>
                      <Slider
                        id="volume"
                        value={volume}
                        onValueChange={setVolume}
                        max={100}
                        step={1}
                      />
                      <Progress value={volume[0]} className="w-full" />
                    </Field>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>
                      Inputs, textarea, select, and toggle groups.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <FieldGroup>
                      <Field>
                        <FieldLabel htmlFor="name">Display name</FieldLabel>
                        <Input id="name" defaultValue="Jean" />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="bio">Bio</FieldLabel>
                        <Textarea
                          id="bio"
                          rows={3}
                          defaultValue="Building calm, useful interfaces."
                        />
                        <FieldDescription>
                          A few words that show up on your profile.
                        </FieldDescription>
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="role">Role</FieldLabel>
                        <Select defaultValue="designer">
                          <SelectTrigger id="role">
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="designer">Designer</SelectItem>
                              <SelectItem value="developer">Developer</SelectItem>
                              <SelectItem value="founder">Founder</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <Field orientation="horizontal">
                        <FieldTitle>Density</FieldTitle>
                        <ToggleGroup
                          type="single"
                          value={density}
                          onValueChange={(value) => {
                            if (value) setDensity(value);
                          }}
                          variant="outline"
                          size="sm"
                          aria-label="Density"
                        >
                          <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
                          <ToggleGroupItem value="comfortable">
                            Comfortable
                          </ToggleGroupItem>
                        </ToggleGroup>
                      </Field>
                    </FieldGroup>
                  </CardContent>
                  <CardFooter className="justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setDensity("comfortable")}
                    >
                      Reset
                    </Button>
                    <Button>
                      <CheckIcon data-icon="inline-start" /> Save changes
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent
                value="data"
                className="mt-6 grid gap-4 lg:grid-cols-[1fr_20rem]"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Team</CardTitle>
                    <CardDescription>
                      Avatars, badges, progress, and row actions.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableCaption>
                        Members of the jean workspace.
                      </TableCaption>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Member</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Profile</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {team.map((member) => (
                          <TableRow key={member.email}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar size="sm">
                                  <AvatarImage
                                    src={member.avatar}
                                    alt={member.name}
                                  />
                                  <AvatarFallback>{member.initials}</AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col">
                                  <span className="font-medium">{member.name}</span>
                                  <span className="text-sm text-muted-foreground">
                                    {member.email}
                                  </span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>{member.role}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  member.status === "Active" ? "default" : "secondary"
                                }
                              >
                                {member.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Progress value={member.progress} className="w-24" />
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label={`Actions for ${member.name}`}
                                  >
                                    <MoreHorizontalIcon />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuGroup>
                                    <DropdownMenuItem>
                                      <UserIcon /> View profile
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <SettingsIcon /> Edit role
                                    </DropdownMenuItem>
                                  </DropdownMenuGroup>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem variant="destructive">
                                    <Trash2Icon /> Remove
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Loading state</CardTitle>
                    <CardDescription>
                      Skeletons stand in while content arrives.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <Skeleton className="size-10 shrink-0 rounded-full" />
                      <div className="flex flex-1 flex-col gap-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-9 w-full" />
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm" className="w-full">
                      Refresh
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="feedback" className="mt-6 grid gap-4 lg:grid-cols-2">
                <div className="flex flex-col gap-4">
                  <Alert>
                    <CircleAlertIcon />
                    <AlertTitle>Everything is editable</AlertTitle>
                    <AlertDescription>
                      These components are local source files, not a package you
                      have to work around.
                    </AlertDescription>
                  </Alert>
                  <Card>
                    <CardHeader>
                      <CardTitle>Questions</CardTitle>
                      <CardDescription>An accordion for the small print.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible>
                        {faqs.map((faq) => (
                          <AccordionItem key={faq.question} value={faq.question}>
                            <AccordionTrigger>{faq.question}</AccordionTrigger>
                            <AccordionContent>{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Overlays & feedback</CardTitle>
                    <CardDescription>
                      Dialogs, confirmation, and tooltips.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap items-center gap-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline">
                          <PlusIcon data-icon="inline-start" /> New project
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Create a project</DialogTitle>
                          <DialogDescription>
                            Give your new workspace a name. You can rename it
                            later.
                          </DialogDescription>
                        </DialogHeader>
                        <FieldGroup>
                          <Field>
                            <FieldLabel htmlFor="project-name">Name</FieldLabel>
                            <Input id="project-name" placeholder="My project" />
                          </Field>
                        </FieldGroup>
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>
                          <DialogClose asChild>
                            <Button>Create</Button>
                          </DialogClose>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline">
                          <Trash2Icon data-icon="inline-start" /> Delete workspace
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete this workspace?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. All projects and
                            members will be removed.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label="More information">
                          <InfoIcon />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        Tooltips add context without clutter.
                      </TooltipContent>
                    </Tooltip>
                  </CardContent>
                  <CardFooter className="text-sm text-muted-foreground">
                    Try opening a dialog or hovering the info button.
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </section>
        </main>

        <Separator />

        <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-12 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} jean</span>
          <div className="flex items-center gap-4">
            <a href="#get-started" className="hover:text-foreground">
              Back to top
            </a>
            <Button variant="ghost" size="sm" asChild>
              <a href="#components">
                Components <ArrowRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}

export default App;
