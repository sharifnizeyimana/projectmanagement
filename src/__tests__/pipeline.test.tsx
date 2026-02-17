import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ProjectManagementDashboardDemo from "../ProjectManagementDashboardDemo";
import { AuthProvider } from "../lib/auth";
import type { Project } from "../lib/types";

vi.mock("../lib/api", () => ({
  getProjects: vi.fn(async () => [
    {
      id: "p1",
      name: "Ops Tracker",
      owner: "Sharif",
      stage: "backlog",
      start: "2026-01-01",
      end: "2026-02-01",
      progress: 10,
      nextMilestone: "2026-01-15",
      tags: ["Ops"],
      members: ["S"],
      timeline: [{ id: "m1", title: "Kickoff", date: "2026-01-15", status: "todo" }],
    },
  ]),
  updateProject: vi.fn(async (project: Project) => project),
  createProject: vi.fn(async (project: Project) => project),
  loginUser: vi.fn(),
}));

const seedUser = () => {
  localStorage.setItem("pm_mvp_auth_v1", JSON.stringify({ email: "user@demo.com", name: "User" }));
};

describe("Pipeline actions", () => {
  it("displays pipeline view with stage columns", async () => {
    seedUser();
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <ProjectManagementDashboardDemo />
      </AuthProvider>
    );

    // Wait for project to load
    expect(await screen.findByText(/ops tracker/i)).toBeInTheDocument();

    // Switch to pipeline view
    await user.click(screen.getByRole("button", { name: /pipeline/i }));

    // Verify stage columns are visible
    expect(screen.getByText(/backlog/i)).toBeInTheDocument();
    expect(screen.getByText(/in progress/i)).toBeInTheDocument();
    expect(screen.getByText(/review/i)).toBeInTheDocument();
    expect(screen.getByText(/done/i)).toBeInTheDocument();

    // Verify project is in the pipeline
    expect(screen.getByText(/ops tracker/i)).toBeInTheDocument();
  });
});
