import type { Project } from "./types";

const escapeCsv = (value: string) => {
  const normalized = value.replace(/\r?\n/g, " ").replace(/"/g, '""');
  return `"${normalized}"`;
};

export const exportProjectsCsv = (projects: Project[]) => {
  const header = [
    "id",
    "name",
    "owner",
    "stage",
    "start",
    "end",
    "progress",
    "nextMilestone",
    "tags",
    "members",
  ];

  const rows = projects.map((project) => [
    project.id,
    project.name,
    project.owner,
    project.stage,
    project.start,
    project.end,
    String(project.progress),
    project.nextMilestone,
    project.tags.join("|"),
    project.members.join("|"),
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map((value) => escapeCsv(String(value))).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `projects-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportMilestonesCsv = (projects: Project[]) => {
  const header = ["projectId", "projectName", "milestoneId", "title", "date", "status"];
  const rows = projects.flatMap((project) =>
    project.timeline.map((milestone) => [
      project.id,
      project.name,
      milestone.id,
      milestone.title,
      milestone.date,
      milestone.status,
    ])
  );

  const csv = [header, ...rows]
    .map((row) => row.map((value) => escapeCsv(String(value))).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `milestones-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportPdfReport = async (projects: Project[]) => {
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const margin = 48;
  const width = doc.internal.pageSize.getWidth();

  doc.setFillColor(16, 16, 16);
  doc.rect(0, 0, width, 140, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text("Project Command Center", margin, 56);
  doc.setFontSize(12);
  doc.text("Portfolio Report", margin, 82);
  doc.text(new Date().toLocaleString(), margin, 102);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(width - 150, 40, 90, 36, 8, 8, "F");
  doc.setTextColor(16, 16, 16);
  doc.setFontSize(12);
  doc.text("PCC", width - 118, 63);

  doc.setTextColor(20, 20, 20);
  doc.setFontSize(12);
  const total = projects.length;
  const done = projects.filter((p) => p.stage === "done").length;
  const inProgress = projects.filter((p) => p.stage === "in_progress").length;
  const review = projects.filter((p) => p.stage === "review").length;
  const backlog = projects.filter((p) => p.stage === "backlog").length;

  doc.text(
    `Projects: ${total}  Backlog: ${backlog}  In Progress: ${inProgress}  Review: ${review}  Done: ${done}`,
    margin,
    170
  );

  autoTable(doc, {
    startY: 200,
    head: [["Project", "Owner", "Stage", "Start", "End", "Progress"]],
    body: projects.map((project) => [
      project.name,
      project.owner,
      project.stage.replace("_", " "),
      project.start,
      project.end,
      `${project.progress}%`,
    ]),
    styles: {
      fontSize: 9,
      textColor: [24, 24, 24],
    },
    headStyles: {
      fillColor: [16, 16, 16],
      textColor: [255, 255, 255],
    },
    alternateRowStyles: { fillColor: [245, 245, 245] },
    margin: { left: margin, right: margin },
  });

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(`Project Command Center • page ${i} of ${pageCount}`, margin, 820);
  }

  doc.save(`portfolio-report-${new Date().toISOString().slice(0, 10)}.pdf`);
};

export const exportProjectsExcel = async (projects: Project[]) => {
  const XLSX = await import("xlsx");

  // Projects sheet
  const projectsData = projects.map((project) => ({
    ID: project.id,
    Name: project.name,
    Owner: project.owner,
    Stage: project.stage.replace("_", " "),
    Start: project.start,
    End: project.end,
    Progress: project.progress,
    "Next Milestone": project.nextMilestone,
    Tags: project.tags.join(", "),
    Members: project.members.join(", "),
  }));

  // Milestones sheet
  const milestonesData = projects.flatMap((project) =>
    project.timeline.map((milestone) => ({
      "Project ID": project.id,
      "Project Name": project.name,
      "Milestone ID": milestone.id,
      Title: milestone.title,
      Date: milestone.date,
      Status: milestone.status,
    }))
  );

  // Summary sheet
  const total = projects.length;
  const done = projects.filter((p) => p.stage === "done").length;
  const inProgress = projects.filter((p) => p.stage === "in_progress").length;
  const review = projects.filter((p) => p.stage === "review").length;
  const backlog = projects.filter((p) => p.stage === "backlog").length;

  const summaryData = [
    { Metric: "Total Projects", Value: total },
    { Metric: "Backlog", Value: backlog },
    { Metric: "In Progress", Value: inProgress },
    { Metric: "Review", Value: review },
    { Metric: "Done", Value: done },
    { Metric: "Completion Rate", Value: `${Math.round((done / total) * 100)}%` },
  ];

  // Create workbook
  const workbook = XLSX.utils.book_new();

  // Add sheets
  const summarySheet = XLSX.utils.json_to_sheet(summaryData);
  const projectsSheet = XLSX.utils.json_to_sheet(projectsData);
  const milestonesSheet = XLSX.utils.json_to_sheet(milestonesData);

  XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
  XLSX.utils.book_append_sheet(workbook, projectsSheet, "Projects");
  XLSX.utils.book_append_sheet(workbook, milestonesSheet, "Milestones");

  // Export
  XLSX.writeFile(workbook, `project-portfolio-${new Date().toISOString().slice(0, 10)}.xlsx`);
};
