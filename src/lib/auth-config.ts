// NextAuth configuration
// In production, configure real providers (Google, GitHub, Credentials, etc.)
// For the static demo, auth is simulated with mock data

import type { Role } from "./mock-data";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: Role;
  teamId?: string;
}

// Demo session for static export
export function getDemoSession(): SessionUser {
  return {
    id: "user-1",
    name: "Alex Rivera",
    email: "alex@pulseshift.io",
    role: "EMPLOYEE",
    teamId: "team-1",
  };
}
