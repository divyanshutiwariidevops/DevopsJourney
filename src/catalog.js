import { SYLLABUS as awsSyllabus } from "./data/aws";
import { SYLLABUS as gcpSyllabus } from "./data/gcp";

export const awsPage = {
  id: "aws",
  path: "/",
  theme: "",
  storageKey: "devops-syllabus-progress-v1",
  brand: "AWS · 4 years",
  documentTitle: "AWS DevOps Engineer Syllabus · 4 Years",
  kicker: "Complete detailed syllabus",
  title: "AWS DevOps Engineer",
  lede: "Designed for an AWS DevOps Engineer with 4 years of experience, targeting mid-level to senior-level DevOps roles.",
  objective: "Move beyond basic AWS services. Become capable of designing, implementing, automating, deploying, securing, monitoring, troubleshooting, and managing production-grade infrastructure.",
  startId: "m1",
  startLabel: "Start with Linux",
  capstoneId: "m24",
  footer: "AWS DevOps Engineer syllabus for 4 years of experience. Checks stay on the device that made them.",
  syllabus: awsSyllabus
};

export const gcpPage = {
  id: "gcp",
  path: "/gcp",
  theme: "theme-gcp",
  storageKey: gcpSyllabus.storageKey,
  brand: "GCP · 4 years",
  documentTitle: "GCP DevOps Engineer Syllabus · 4 Years",
  kicker: "Complete detailed syllabus · Modules 2–24",
  title: "GCP DevOps Engineer",
  lede: "Designed for a Google Cloud DevOps Engineer with 4 years of experience, targeting mid-level to senior-level roles. GKE is one of the skills this track expects you to know deeply.",
  objective: "Design, automate, deploy, secure, monitor, troubleshoot, and recover production infrastructure on Google Cloud, from organization hierarchy and VPC through GKE, Cloud Run, and Terraform.",
  startId: "m2",
  startLabel: "Start with GCP fundamentals",
  capstoneId: "m24",
  footer: "GCP checks stay on this device, separate from the AWS syllabus.",
  syllabus: gcpSyllabus
};
