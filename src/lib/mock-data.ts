// Mock data for the static demo / GitHub Pages deployment
// In production, this would come from Prisma + PostgreSQL

export type Role = "ADMIN" | "MANAGER" | "EMPLOYEE";
export type CheckInStatus = "DRAFT" | "SUBMITTED" | "REVIEWED";
export type ObjectiveScope = "COMPANY" | "TEAM" | "INDIVIDUAL";

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: Role;
  teamId?: string;
}

export interface Team {
  id: string;
  name: string;
  managerId: string;
}

export interface CoreValue {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface Shoutout {
  id: string;
  giverId: string;
  giver: User;
  receiverId: string;
  receiver: User;
  message: string;
  coreValueId: string;
  coreValue: CoreValue;
  createdAt: string;
  reactions: { emoji: string; count: number }[];
}

export interface CheckInQuestion {
  id: string;
  text: string;
  orderIndex: number;
  isRequired: boolean;
}

export interface CheckIn {
  id: string;
  userId: string;
  weekStart: string;
  status: CheckInStatus;
  submittedAt?: string;
  answers: { questionId: string; answer: string }[];
}

export interface Objective {
  id: string;
  title: string;
  description?: string;
  scope: ObjectiveScope;
  ownerId: string;
  quarter: string;
  keyResults: KeyResult[];
}

export interface KeyResult {
  id: string;
  title: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  ownerId: string;
}

export interface OneOnOne {
  id: string;
  managerId: string;
  manager: User;
  reportId: string;
  report: User;
  agendaItems: AgendaItem[];
}

export interface AgendaItem {
  id: string;
  authorId: string;
  author: User;
  content: string;
  isComplete: boolean;
  createdAt: string;
}

// ─── Seed Data ────────────────────────────────────────────────────

export const currentUser: User = {
  id: "user-1",
  name: "Alex Rivera",
  email: "alex@pulseshift.io",
  role: "EMPLOYEE",
  teamId: "team-1",
};

export const users: User[] = [
  currentUser,
  { id: "user-2", name: "Sarah Chen", email: "sarah@pulseshift.io", role: "MANAGER", teamId: "team-1" },
  { id: "user-3", name: "Marcus Johnson", email: "marcus@pulseshift.io", role: "EMPLOYEE", teamId: "team-1" },
  { id: "user-4", name: "Priya Patel", email: "priya@pulseshift.io", role: "EMPLOYEE", teamId: "team-2" },
  { id: "user-5", name: "Jordan Lee", email: "jordan@pulseshift.io", role: "ADMIN" },
  { id: "user-6", name: "Emma Wilson", email: "emma@pulseshift.io", role: "EMPLOYEE", teamId: "team-1" },
  { id: "user-7", name: "David Kim", email: "david@pulseshift.io", role: "MANAGER", teamId: "team-2" },
];

export const teams: Team[] = [
  { id: "team-1", name: "Engineering", managerId: "user-2" },
  { id: "team-2", name: "Product", managerId: "user-7" },
];

export const coreValues: CoreValue[] = [
  { id: "val-1", name: "Innovation", emoji: "💡", color: "#6366f1" },
  { id: "val-2", name: "Collaboration", emoji: "🤝", color: "#0ea5e9" },
  { id: "val-3", name: "Ownership", emoji: "🎯", color: "#f59e0b" },
  { id: "val-4", name: "Growth", emoji: "🌱", color: "#22c55e" },
  { id: "val-5", name: "Empathy", emoji: "💜", color: "#a855f7" },
];

export const shoutouts: Shoutout[] = [
  {
    id: "shout-1",
    giverId: "user-2",
    giver: users[1],
    receiverId: "user-1",
    receiver: users[0],
    message: "Amazing work shipping the new dashboard feature ahead of schedule. Your attention to detail really shows!",
    coreValueId: "val-1",
    coreValue: coreValues[0],
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    reactions: [{ emoji: "🔥", count: 4 }, { emoji: "👏", count: 7 }],
  },
  {
    id: "shout-2",
    giverId: "user-3",
    giver: users[2],
    receiverId: "user-4",
    receiver: users[3],
    message: "Thank you for jumping in to help debug the auth issue yesterday. True team player!",
    coreValueId: "val-2",
    coreValue: coreValues[1],
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    reactions: [{ emoji: "❤️", count: 3 }, { emoji: "🙌", count: 5 }],
  },
  {
    id: "shout-3",
    giverId: "user-4",
    giver: users[3],
    receiverId: "user-6",
    receiver: users[5],
    message: "Your presentation at the all-hands was incredibly well-prepared. You made complex topics easy to understand.",
    coreValueId: "val-4",
    coreValue: coreValues[3],
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    reactions: [{ emoji: "⭐", count: 8 }, { emoji: "👏", count: 6 }],
  },
  {
    id: "shout-4",
    giverId: "user-6",
    giver: users[5],
    receiverId: "user-3",
    receiver: users[2],
    message: "Marcus took complete ownership of the API migration project and delivered flawlessly. Incredible work!",
    coreValueId: "val-3",
    coreValue: coreValues[2],
    createdAt: new Date(Date.now() - 48 * 3600000).toISOString(),
    reactions: [{ emoji: "🚀", count: 5 }],
  },
];

export const checkInQuestions: CheckInQuestion[] = [
  { id: "q-1", text: "What went well this week?", orderIndex: 0, isRequired: true },
  { id: "q-2", text: "What were your biggest blockers or challenges?", orderIndex: 1, isRequired: true },
  { id: "q-3", text: "What are your top priorities for next week?", orderIndex: 2, isRequired: true },
  { id: "q-4", text: "How are you feeling overall? (1-5)", orderIndex: 3, isRequired: false },
  { id: "q-5", text: "Is there anything your manager can help with?", orderIndex: 4, isRequired: false },
];

export const currentCheckIn: CheckIn | null = null; // No check-in yet this week

export const pastCheckIns: CheckIn[] = [
  {
    id: "ci-1",
    userId: "user-1",
    weekStart: new Date(Date.now() - 7 * 86400000).toISOString(),
    status: "REVIEWED",
    submittedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    answers: [
      { questionId: "q-1", answer: "Shipped the new notification system and got great feedback from beta users." },
      { questionId: "q-2", answer: "Had some trouble with the CI pipeline - builds were flaky." },
      { questionId: "q-3", answer: "Start working on the analytics dashboard and fix remaining CI issues." },
    ],
  },
];

export const objectives: Objective[] = [
  {
    id: "obj-1",
    title: "Launch V2 Platform",
    description: "Ship the complete V2 platform with all core features",
    scope: "COMPANY",
    ownerId: "user-5",
    quarter: "2026-Q1",
    keyResults: [
      { id: "kr-1", title: "Complete all MVP features", targetValue: 100, currentValue: 72, unit: "%", ownerId: "user-5" },
      { id: "kr-2", title: "Achieve 99.9% uptime", targetValue: 99.9, currentValue: 99.7, unit: "%", ownerId: "user-2" },
      { id: "kr-3", title: "Onboard 50 beta customers", targetValue: 50, currentValue: 34, unit: "customers", ownerId: "user-7" },
    ],
  },
  {
    id: "obj-2",
    title: "Improve Frontend Performance",
    description: "Make the app feel instant for all users",
    scope: "TEAM",
    ownerId: "user-2",
    quarter: "2026-Q1",
    keyResults: [
      { id: "kr-4", title: "Reduce LCP to under 1.5s", targetValue: 100, currentValue: 85, unit: "%", ownerId: "user-1" },
      { id: "kr-5", title: "Achieve Core Web Vitals pass rate", targetValue: 95, currentValue: 78, unit: "%", ownerId: "user-3" },
    ],
  },
  {
    id: "obj-3",
    title: "Build Analytics Dashboard",
    description: "Design and implement the team analytics feature",
    scope: "INDIVIDUAL",
    ownerId: "user-1",
    quarter: "2026-Q1",
    keyResults: [
      { id: "kr-6", title: "Complete UI designs", targetValue: 100, currentValue: 100, unit: "%", ownerId: "user-1" },
      { id: "kr-7", title: "Implement data visualization components", targetValue: 100, currentValue: 45, unit: "%", ownerId: "user-1" },
      { id: "kr-8", title: "Write integration tests", targetValue: 100, currentValue: 20, unit: "%", ownerId: "user-1" },
    ],
  },
];

export const oneOnOnes: OneOnOne[] = [
  {
    id: "ono-1",
    managerId: "user-2",
    manager: users[1],
    reportId: "user-1",
    report: users[0],
    agendaItems: [
      { id: "ai-1", authorId: "user-1", author: users[0], content: "Discuss timeline for analytics dashboard", isComplete: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
      { id: "ai-2", authorId: "user-2", author: users[1], content: "Review Q1 OKR progress", isComplete: false, createdAt: new Date(Date.now() - 7200000).toISOString() },
      { id: "ai-3", authorId: "user-1", author: users[0], content: "Talk about career growth path", isComplete: false, createdAt: new Date(Date.now() - 86400000).toISOString() },
      { id: "ai-4", authorId: "user-2", author: users[1], content: "Follow up on CI pipeline issues from last week", isComplete: true, createdAt: new Date(Date.now() - 5 * 86400000).toISOString() },
    ],
  },
];
