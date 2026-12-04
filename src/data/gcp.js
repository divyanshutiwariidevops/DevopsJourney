export const SYLLABUS = {
  storageKey: "devops-syllabus-gcp-progress-v1",
  outcomes: [
    "Design production-ready Google Cloud architecture.",
    "Build CI/CD with Cloud Build, Cloud Deploy, and GitHub Actions.",
    "Operate Google Kubernetes Engine and Cloud Run.",
    "Implement Infrastructure as Code with Terraform on GCP.",
    "Handle production incidents across Compute Engine, VPC, GKE, and Cloud Run.",
    "Implement security, monitoring, backup, and disaster recovery.",
    "Optimize Google Cloud infrastructure costs.",
    "Handle real-world GCP scenarios and technical interviews."
  ],
  tracks: [
    { id: "all", label: "All modules" },
    { id: "must", label: "Must-know" },
    { id: "operate", label: "Operate" },
    { id: "senior", label: "Senior" },
    { id: "practice", label: "Interview & build" }
  ],
  phases: [
    { id: "foundations", label: "Foundations" },
    { id: "compute", label: "Compute" },
    { id: "network", label: "Networking" },
    { id: "containers", label: "Containers" },
    { id: "delivery", label: "Delivery" },
    { id: "registry", label: "Registry" },
    { id: "platform", label: "Platform" },
    { id: "protect", label: "Protect" },
    { id: "observe", label: "Observe" },
    { id: "data", label: "Data & events" },
    { id: "reliability", label: "Reliability" },
    { id: "governance", label: "Governance" },
    { id: "automation", label: "Automation" },
    { id: "architecture", label: "Architecture" },
    { id: "senior", label: "Senior" },
    { id: "practice", label: "Practice" }
  ],
  modules: [
    {
      id: "m2", num: "02", short: "Fundamentals", track: "must", phase: "foundations",
      priority: "must", priorityLabel: "Must be strong",
      title: "GCP Fundamentals & Cloud Architecture",
      note: "Hierarchy, identity, and how a Google Cloud estate is organized",
      intro: "Know the resource hierarchy, how IAM is inherited, and how projects, billing, and the CLI fit together before you design anything on top.",
      sections: [
        { code: "2.1", title: "GCP Fundamentals", items: [
          "What is Google Cloud Platform?",
          "GCP global infrastructure",
          "Regions", "Zones", "Multi-regional locations", "Global locations", "Edge network",
          "GCP resource hierarchy", "Organization", "Folders", "Projects", "Resources",
          "Resource naming conventions",
          "GCP Shared Responsibility Model",
          "Google Cloud Well-Architected Framework",
          "GCP service categories",
          "GCP console", "Cloud Shell", "Google Cloud CLI (gcloud)", "Cloud SDK",
          "REST APIs", "Google Cloud APIs",
          "Quotas and limits", "Billing accounts", "Projects and billing association"
        ]},
        { code: "2.2", title: "Resource Management", items: [
          "Organization policies", "Project creation", "Project deletion", "Project recovery",
          "Resource labels", "Resource tags", "IAM inheritance", "Folders and projects",
          "Resource Manager API", "Project-level permissions", "Service enablement",
          "API quotas", "Resource locations", "Organization-level governance"
        ]},
        { code: "2.3", title: "GCP CLI", items: [
          "gcloud init", "gcloud auth login", "gcloud auth application-default login",
          "gcloud config", "gcloud projects list", "gcloud projects create", "gcloud services enable",
          "gcloud compute instances list", "gcloud container clusters list", "gcloud run services list",
          "gcloud artifacts repositories list", "gcloud logging read", "gcloud monitoring",
          "gcloud config configurations", "gcloud components"
        ]},
        { code: "2.4", title: "Google Cloud IAM", items: [
          "IAM architecture", "Principals", "Users", "Groups", "Service accounts", "IAM roles",
          "Basic roles", "Predefined roles", "Custom roles", "Primitive roles and their risks",
          "Resource-level permissions", "Organization-level permissions", "Folder-level permissions", "Project-level permissions",
          "Service account impersonation", "Service account keys", "Workload Identity Federation",
          "IAM Conditions", "IAM Deny policies", "Policy Troubleshooter", "Policy Analyzer",
          "Cloud Audit Logs", "Least privilege", "Cross-project access", "Service account best practices"
        ]},
        { code: "2.5", title: "Organization & Multi-Project Architecture", items: [
          "Organization structure", "Folder structure", "Shared VPC", "Host project", "Service projects",
          "Centralized billing", "Centralized logging", "Centralized monitoring",
          "Development project", "Staging project", "Production project", "Security project", "Shared services project",
          "Organization policies", "Resource hierarchy governance"
        ]}
      ],
      projects: [
        "Create organization, folder, and project hierarchy",
        "Create multiple service accounts",
        "Configure custom IAM roles",
        "Implement cross-project access",
        "Configure service account impersonation",
        "Configure centralized billing and resource labels"
      ]
    },
    {
      id: "m3", num: "03", short: "Compute Engine", track: "must", phase: "compute",
      priority: "high", priorityLabel: "High priority",
      title: "Compute Engine (GCE)",
      note: "VMs, disks, and managed instance groups",
      intro: "Run virtual machines you can patch, scale, and reach without opening the network to the world.",
      sections: [
        { code: "3.1", title: "Compute Engine Fundamentals", items: [
          "Compute Engine architecture", "VM instances", "Machine families",
          "General-purpose instances", "Compute-optimized instances", "Memory-optimized instances", "Accelerator-optimized instances",
          "Custom machine types", "Shared-core machines", "Spot VMs", "On-demand instances",
          "Reservations", "Committed use discounts", "Sole-tenant nodes",
          "Instance templates", "Managed instance groups", "Unmanaged instance groups"
        ]},
        { code: "3.2", title: "VM Management", items: [
          "VM creation", "VM deletion", "VM startup and shutdown", "VM reset", "VM suspension",
          "VM snapshots", "VM cloning", "Custom images", "Machine image",
          "Startup scripts", "Shutdown scripts", "Metadata", "Labels", "Tags",
          "SSH access", "OS Login", "IAP TCP forwarding", "Serial console",
          "VM monitoring", "VM troubleshooting"
        ]},
        { code: "3.3", title: "Persistent Disks", items: [
          "Standard Persistent Disk", "Balanced Persistent Disk", "SSD Persistent Disk", "Extreme Persistent Disk",
          "Hyperdisk families", "Boot disks", "Data disks", "Disk resizing",
          "Disk snapshots", "Snapshot schedules", "Disk cloning", "Disk attachment", "Disk detachment",
          "Disk encryption", "CMEK", "CSEK concepts", "Regional persistent disks",
          "Disk performance", "Disk recovery"
        ]},
        { code: "3.4", title: "Managed Instance Groups (MIG)", items: [
          "MIG architecture", "Instance templates", "Regional MIG", "Zonal MIG",
          "Autoscaling", "Autohealing", "Health checks",
          "Rolling updates", "Canary updates", "Proactive updates", "Stateful MIG",
          "Load balancer integration", "Instance redistribution", "MIG troubleshooting"
        ]},
        { code: "3.5", title: "Advanced Compute Operations", items: [
          "Live migration", "Automatic restart", "Host maintenance",
          "Preemptible VM concepts and Spot VM differences",
          "Shielded VMs", "Confidential VMs", "OS Config", "VM Manager",
          "Guest policies", "Patch management", "VM inventory",
          "Serial port troubleshooting", "Resource quotas", "CPU and memory optimization"
        ]}
      ],
      projects: [
        "Create a production Compute Engine VM",
        "Configure a regional MIG",
        "Configure autoscaling and autohealing",
        "Attach and resize persistent disks",
        "Configure IAP-based secure SSH",
        "Deploy Node.js applications on GCE"
      ]
    },
    {
      id: "m4", num: "04", short: "Networking", track: "must", phase: "network",
      priority: "critical", priorityLabel: "Critical",
      title: "GCP Networking – VPC & Advanced Networking",
      note: "Critical for production",
      intro: "Google Cloud networking is global by default. Design subnets, NAT, load balancing, DNS, and hybrid paths you can troubleshoot.",
      sections: [
        { code: "4.1", title: "VPC Fundamentals", items: [
          "VPC architecture", "Global VPC", "Regional subnets", "Custom mode VPC", "Auto mode VPC",
          "Subnet creation", "Primary IP ranges", "Secondary IP ranges",
          "Internal IP addresses", "External IP addresses", "Static IP", "Ephemeral IP", "Alias IP ranges",
          "Routes", "Dynamic routing", "Firewall rules", "Firewall policies",
          "Network tags", "Secure tags", "Network interfaces", "Shared VPC"
        ]},
        { code: "4.2", title: "Firewall & Network Security", items: [
          "VPC firewall rules", "Ingress rules", "Egress rules", "Allow rules", "Deny rules",
          "Priority", "Direction", "Target tags", "Target service accounts",
          "Hierarchical firewall policies", "Global network firewall policies", "Regional network firewall policies",
          "Firewall logging", "Network segmentation", "Least privilege network access"
        ]},
        { code: "4.3", title: "Cloud NAT", items: [
          "Cloud NAT architecture", "Public NAT", "Private NAT",
          "NAT IP allocation", "Manual NAT IP allocation", "Automatic NAT IP allocation",
          "NAT logging", "Port allocation", "NAT troubleshooting", "NAT high availability",
          "Static egress IP", "Cloud Router integration"
        ]},
        { code: "4.4", title: "Cloud Load Balancing", items: [
          "Global load balancing", "Regional load balancing",
          "External Application Load Balancer", "Internal Application Load Balancer",
          "External Proxy Network Load Balancer", "Internal Proxy Network Load Balancer",
          "External Passthrough Network Load Balancer", "Internal Passthrough Network Load Balancer",
          "Target pools (legacy)", "Backend services", "Backend buckets", "URL maps",
          "Host-based routing", "Path-based routing", "SSL certificates", "SSL policies",
          "Health checks", "Named ports", "Session affinity",
          "Cloud Armor integration", "CDN integration", "Load balancer logging", "Load balancer troubleshooting"
        ]},
        { code: "4.5", title: "Cloud DNS", items: [
          "Public zones", "Private zones", "DNS records",
          "A and AAAA records", "CNAME records", "MX records", "TXT records", "NS records",
          "DNS forwarding", "DNS peering", "DNS policies", "DNSSEC",
          "DNS resolution", "Split-horizon DNS", "DNS troubleshooting"
        ]},
        { code: "4.6", title: "Advanced Networking", items: [
          "VPC Peering", "Network Connectivity Center", "Cloud VPN", "HA VPN", "Classic VPN (legacy)",
          "Cloud Router", "BGP", "Cloud Interconnect", "Dedicated Interconnect", "Partner Interconnect", "Cross-Cloud Interconnect",
          "Private Service Connect", "Private Google Access", "Private Services Access", "VPC Service Controls",
          "Network Intelligence Center", "Connectivity Tests", "Network Analyzer", "Packet Mirroring",
          "Network Topology", "Flow Logs", "Cloud IDS", "Network architecture troubleshooting"
        ]},
        { code: "4.7", title: "Hybrid and Multi-Cloud Networking", items: [
          "On-premises to GCP connectivity", "Site-to-Site VPN", "HA VPN with BGP", "Cloud Interconnect",
          "AWS to GCP connectivity", "Azure to GCP connectivity", "Multi-region connectivity",
          "Centralized network architecture", "Hub-and-spoke network design", "Shared VPC network design"
        ]}
      ],
      projects: [
        "Create a custom VPC with public and private subnets",
        "Configure Cloud NAT with a static external IP",
        "Deploy internal and external load balancers",
        "Configure Cloud DNS",
        "Connect multiple VPCs through Network Connectivity Center",
        "Implement private VM access using IAP",
        "Build AWS-to-GCP hybrid connectivity in a lab"
      ]
    },
    {
      id: "m5", num: "05", short: "GKE", track: "must", phase: "containers",
      priority: "highest", priorityLabel: "Highest priority",
      title: "Google Kubernetes Engine (GKE)",
      note: "One of the strongest skills at four years",
      intro: "For a GCP DevOps Engineer with four years of experience, GKE should be one of your strongest technical skills. Build, expose, secure, scale, and recover clusters.",
      sections: [
        { code: "5.1", title: "Kubernetes Fundamentals", items: [
          "Container orchestration", "Kubernetes architecture", "Control plane", "Worker nodes",
          "API Server", "Scheduler", "Controller Manager", "etcd", "Kubelet", "Kube-proxy",
          "Container Runtime Interface", "Kubernetes objects", "Declarative configuration", "Imperative commands", "Kubernetes YAML"
        ]},
        { code: "5.2", title: "Kubernetes Workloads", items: [
          "Pods", "ReplicaSets", "Deployments", "StatefulSets", "DaemonSets", "Jobs", "CronJobs",
          "Init containers", "Sidecar containers", "Static pods",
          "Namespaces", "Labels and selectors", "Annotations", "ConfigMaps", "Secrets",
          "Resource requests and limits", "Liveness probes", "Readiness probes", "Startup probes"
        ]},
        { code: "5.3", title: "Kubernetes Networking", items: [
          "ClusterIP", "NodePort", "LoadBalancer", "ExternalName", "Headless services",
          "Cluster DNS", "CoreDNS", "Ingress", "Ingress controllers",
          "Gateway API", "GatewayClass", "Gateway", "HTTPRoute", "TLSRoute concepts",
          "Network Policies", "CNI", "Pod-to-pod networking", "Service-to-service communication",
          "Internal and external traffic routing"
        ]},
        { code: "5.4", title: "Kubernetes Storage", items: [
          "Volumes", "Persistent Volumes", "Persistent Volume Claims", "StorageClass",
          "Dynamic provisioning", "Static provisioning", "CSI drivers",
          "Persistent disk CSI driver", "Filestore CSI driver", "Volume snapshots",
          "Stateful application storage", "Storage troubleshooting"
        ]},
        { code: "5.5", title: "Kubernetes Scheduling & Autoscaling", items: [
          "Node selectors", "Node affinity", "Pod affinity", "Pod anti-affinity",
          "Taints and tolerations", "Topology spread constraints", "Priority classes",
          "Pod Disruption Budgets", "Resource quotas", "Limit ranges",
          "Horizontal Pod Autoscaler", "Vertical Pod Autoscaler", "Cluster Autoscaler",
          "Node auto-provisioning", "Karpenter concepts and GKE-native alternatives"
        ]},
        { code: "5.6", title: "GKE Architecture", items: [
          "GKE architecture", "Standard clusters", "Autopilot clusters", "Regional clusters", "Zonal clusters",
          "Private clusters", "Public clusters", "Control plane", "Node pools", "Managed node pools",
          "Release channels", "Cluster upgrades", "Node upgrades", "Maintenance windows", "Maintenance exclusions",
          "GKE version management", "Cluster creation using Console", "Cluster creation using gcloud", "Cluster creation using Terraform"
        ]},
        { code: "5.7", title: "GKE Networking", items: [
          "VPC-native clusters", "Alias IP ranges", "Pod secondary ranges", "Service secondary ranges",
          "GKE Dataplane V2", "VPC-native routing", "GKE Ingress", "Gateway API",
          "Google Cloud Load Balancer integration", "Internal load balancer", "External load balancer",
          "GKE Network Policy", "Network endpoint groups (NEGs)", "Container-native load balancing",
          "Shared VPC with GKE", "Cloud NAT for GKE", "Private Google Access", "Private cluster connectivity",
          "DNS configuration", "Multi-cluster networking", "GKE networking troubleshooting"
        ]},
        { code: "5.8", title: "GKE Security", items: [
          "Workload Identity Federation for GKE", "Kubernetes service accounts", "Google Cloud service accounts",
          "IAM integration", "RBAC", "Network Policies", "Binary Authorization", "Container Analysis",
          "Artifact Registry security", "Secret Manager integration", "Config Connector", "Policy Controller",
          "GKE Sandbox", "Shielded GKE nodes", "Control plane access", "Private nodes", "Authorized networks",
          "Audit logging", "Security posture", "Vulnerability scanning"
        ]},
        { code: "5.9", title: "GKE Advanced Features", items: [
          "GKE Autopilot", "GKE Standard", "GKE Fleet", "Fleet management",
          "Multi-cluster Services", "Multi-cluster Ingress", "Multi-cluster Gateway",
          "Config Sync", "Policy Controller", "GKE Backup for GKE",
          "GKE cost optimization", "GKE node auto-provisioning", "GKE maintenance management",
          "GKE observability", "GKE troubleshooting"
        ]},
        { code: "5.10", title: "Helm & GitOps", items: [
          "Helm architecture", "Helm charts", "Values.yaml", "Templates", "Reusable charts", "Chart dependencies",
          "Helm upgrade", "Helm rollback", "Helm hooks", "Helm repositories",
          "Argo CD", "ApplicationSets", "GitOps workflows", "Automated synchronization", "Self-healing", "Pruning",
          "Multi-environment deployments", "Flux CD basics", "Config Sync"
        ]},
        { code: "5.11", title: "GKE Production Troubleshooting", items: [
          "CrashLoopBackOff", "ImagePullBackOff", "OOMKilled", "Pending pods", "Evicted pods", "Node NotReady",
          "Pod scheduling failures", "DNS resolution issues", "Gateway routing issues", "HTTPRoute issues",
          "Load balancer health-check failures", "NEG readiness problems", "Persistent disk mounting errors",
          "IP address exhaustion", "Cluster upgrade failures", "Workload Identity permission errors",
          "Image pull authentication failures", "High CPU and memory usage", "Control plane connectivity issues"
        ]}
      ],
      projects: [
        "Create a regional GKE cluster",
        "Deploy five Node.js applications using separate namespaces",
        "Configure five ClusterIP services",
        "Configure one external Gateway with five HTTPRoutes",
        "Configure a static IP and Cloud DNS",
        "Configure managed SSL certificates",
        "Configure Secret Manager and Workload Identity",
        "Implement HPA and cluster autoscaling",
        "Implement Helm and Argo CD",
        "Configure Cloud Monitoring and centralized logging"
      ]
    },
    {
      id: "m6", num: "06", short: "Cloud Run", track: "must", phase: "containers",
      priority: "high", priorityLabel: "High priority",
      title: "Cloud Run & Serverless Containers",
      note: "Revisions, private networking, and traffic control",
      intro: "Ship containers without managing nodes, then control revisions, egress, secrets, and rollback.",
      sections: [
        { code: "6.1", title: "Cloud Run Fundamentals", items: [
          "Serverless architecture", "Cloud Run architecture", "Cloud Run services", "Cloud Run jobs", "Cloud Run worker pools",
          "Container-based deployment", "Source-based deployment", "Service revisions", "Revision traffic splitting",
          "Traffic migration", "Rollback", "Automatic scaling", "Minimum instances", "Maximum instances",
          "Concurrency", "CPU allocation", "Memory allocation", "Request timeout",
          "Startup probes", "Liveness probes", "Ingress settings", "Egress settings",
          "Authentication", "Public and private services"
        ]},
        { code: "6.2", title: "Cloud Run Networking", items: [
          "VPC connectors", "Direct VPC egress", "Private IP connectivity", "Cloud SQL connectivity",
          "Static outbound IP using Cloud NAT", "Serverless load balancing", "Internal load balancing",
          "Custom domains", "SSL certificates", "Cloud CDN integration", "Service-to-service communication"
        ]},
        { code: "6.3", title: "Cloud Run Security", items: [
          "Service accounts", "IAM authentication", "Invoker permissions", "Secret Manager",
          "Environment variables", "Container security", "Binary Authorization", "Artifact Registry",
          "Workload identity", "Secure deployment"
        ]},
        { code: "6.4", title: "Cloud Run CI/CD", items: [
          "Cloud Build integration", "GitHub integration", "GitHub Actions deployment",
          "Artifact Registry integration", "Cloud Deploy integration", "Automated builds",
          "Revision-based deployment", "Traffic splitting", "Canary releases", "Automated rollback"
        ]},
        { code: "6.5", title: "Cloud Run Monitoring", items: [
          "Cloud Logging", "Cloud Monitoring", "Request metrics", "Container metrics", "Error metrics",
          "Latency monitoring", "Alert policies", "Log-based metrics", "Troubleshooting"
        ]}
      ],
      projects: [
        "Deploy a Node.js Express application on Cloud Run",
        "Deploy a Next.js application on Cloud Run",
        "Connect Cloud Run with Cloud SQL",
        "Configure private VPC connectivity",
        "Configure a static egress IP",
        "Implement traffic splitting and rollback",
        "Automate deployment through GitHub Actions"
      ]
    },
    {
      id: "m7", num: "07", short: "CI/CD", track: "must", phase: "delivery",
      priority: "very-high", priorityLabel: "Very high priority",
      title: "CI/CD – Cloud Build, Cloud Deploy & GitHub Actions",
      note: "Build, promote, approve, and roll back",
      intro: "Own the path from commit to GKE or Cloud Run, including federation, approvals, and rollback.",
      sections: [
        { code: "7.1", title: "CI/CD Fundamentals", items: [
          "Continuous Integration", "Continuous Delivery", "Continuous Deployment",
          "Pipeline architecture", "Build stages", "Test stages", "Deployment stages",
          "Build artifacts", "Release management", "Pipeline triggers", "Webhooks",
          "Environment separation", "Automated testing", "Deployment strategies", "Pipeline security"
        ]},
        { code: "7.2", title: "Cloud Build", items: [
          "Cloud Build architecture", "Build triggers", "Build configuration", "cloudbuild.yaml", "Build steps",
          "Build workers", "Substitutions", "Built-in environment variables", "User-defined variables",
          "Secrets integration", "Secret Manager", "Cloud Build service accounts",
          "Build logs", "Build artifacts", "Docker builds", "Artifact Registry integration", "GitHub integration",
          "Private pools", "VPC connectivity", "Build caching", "Parallel builds",
          "Build troubleshooting", "Build security"
        ]},
        { code: "7.3", title: "Cloud Deploy", items: [
          "Cloud Deploy architecture", "Delivery pipelines", "Targets", "Releases", "Rollouts", "Skaffold",
          "Target configuration", "GKE deployment", "Cloud Run deployment", "Canary deployment",
          "Approval workflows", "Rollback", "Promotion between environments", "Deployment verification", "Release management"
        ]},
        { code: "7.4", title: "GitHub Actions with GCP", items: [
          "Workflow YAML", "Workflow triggers", "Jobs and steps", "GitHub runners", "Self-hosted runners",
          "Secrets and variables", "Reusable workflows", "Matrix builds", "Artifact management", "Build caching",
          "Environment approvals", "Workflow permissions", "OIDC authentication", "Workload Identity Federation",
          "GCP service account impersonation", "GKE deployment", "Cloud Run deployment", "Terraform deployment", "Pipeline security"
        ]},
        { code: "7.5", title: "Jenkins with GCP", items: [
          "Jenkins architecture", "Jenkins agents", "Jenkins installation on GCE", "Jenkins on GKE",
          "Jenkins plugins", "Jenkinsfile", "Declarative pipelines", "Scripted pipelines", "Shared libraries",
          "Credentials", "Docker-based agents", "Kubernetes-based agents",
          "Artifact Registry integration", "GKE deployment", "Cloud Run deployment", "Terraform pipelines",
          "Pipeline approval", "Jenkins backup and recovery"
        ]},
        { code: "7.6", title: "GitLab CI/CD with GCP", items: [
          "GitLab runners", ".gitlab-ci.yml", "Build stages", "Deployment stages",
          "Docker executor", "Kubernetes executor", "Variables", "Artifacts", "Cache", "Protected variables",
          "OIDC integration", "GCP authentication", "Artifact Registry integration",
          "GKE deployment", "Cloud Run deployment"
        ]},
        { code: "7.7", title: "Deployment Strategies", items: [
          "Rolling deployment", "Blue-green deployment", "Canary deployment", "Recreate deployment",
          "Traffic splitting", "Zero-downtime deployment", "Automated rollback", "Manual approval",
          "Progressive delivery", "Release promotion", "Database migration strategy"
        ]},
        { code: "7.8", title: "CI/CD Security", items: [
          "OIDC", "Workload Identity Federation", "IAM least privilege", "Secret Manager",
          "Secret scanning", "Container scanning", "Dependency scanning", "Artifact signing", "SBOM",
          "SAST", "DAST", "IaC scanning", "Deployment approval", "Supply chain security"
        ]}
      ],
      projects: [
        "React/Vite CI/CD using Cloud Build",
        "Node.js CI/CD using GitHub Actions",
        "Deploy Docker images to Artifact Registry",
        "Deploy applications to GKE",
        "Deploy applications to Cloud Run",
        "Build a Jenkins pipeline using GCP",
        "Configure Cloud Deploy with staging and production",
        "Implement automated rollback"
      ]
    },
    {
      id: "m8", num: "08", short: "Artifact Registry", track: "operate", phase: "registry",
      priority: "core", priorityLabel: "Core",
      title: "Artifact Registry & Container Management",
      note: "Images, scanning, and promotion",
      intro: "Treat the registry as part of the supply chain: permissions, digests, scanning, and cleanup.",
      sections: [
        { code: "8.1", title: "Artifact Registry", items: [
          "Artifact Registry architecture", "Docker repositories", "npm repositories", "Maven repositories", "Python repositories",
          "Remote repositories", "Standard repositories", "Virtual repositories",
          "Repository creation", "Repository permissions", "IAM integration", "Repository locations",
          "Image tags", "Image digests", "Image retention", "Cleanup policies",
          "Vulnerability scanning", "Image signing", "Cross-project access", "Cross-region replication strategies",
          "Docker authentication", "CI/CD integration"
        ]},
        { code: "8.2", title: "Container Image Management", items: [
          "Dockerfile optimization", "Multi-stage builds", "Layer caching", "BuildKit",
          "Image tagging strategy", "Semantic versioning", "Immutable tags", "Container image promotion",
          "Image vulnerability scanning", "SBOM generation", "Container signing", "Image provenance",
          "Registry cleanup", "Image lifecycle management"
        ]}
      ],
      projects: [
        "Create Artifact Registry repositories",
        "Push Docker images using Cloud Build",
        "Configure cross-project repository access",
        "Implement image scanning",
        "Build automated image cleanup policies"
      ]
    },
    {
      id: "m9", num: "09", short: "Terraform", track: "must", phase: "platform",
      priority: "must", priorityLabel: "Must be strong",
      title: "Terraform & Infrastructure as Code on GCP",
      note: "Modules, remote state, and multi-project provisioning",
      intro: "Provision projects, networks, GKE, and Cloud Run from reviewed code, with state you can lock and recover.",
      sections: [
        { code: "9.1", title: "IaC Fundamentals", items: [
          "Infrastructure as Code", "Declarative vs imperative", "Idempotency",
          "Infrastructure provisioning", "Infrastructure drift", "Mutable vs immutable infrastructure",
          "State management", "Reusable modules", "Environment separation", "Infrastructure automation"
        ]},
        { code: "9.2", title: "Terraform Fundamentals", items: [
          "Terraform architecture", "Providers", "Resources", "Data sources", "Variables", "Outputs", "Locals",
          "Functions", "Expressions", "Dependencies", "Count", "For_each", "Dynamic blocks", "Conditional expressions",
          "Lifecycle", "Modules", "Module versioning", "Workspaces",
          "State files", "State locking", "Backend configuration", "Terraform CLI",
          "Plan and apply", "Import", "State management", "Refresh-only operations"
        ]},
        { code: "9.3", title: "GCP Terraform Provider", items: [
          "Google provider", "Google Beta provider", "Project provisioning", "API enablement",
          "IAM roles", "Service accounts", "VPC networks", "Subnets", "Firewall rules",
          "Cloud Router", "Cloud NAT", "Compute Engine", "Persistent disks", "Instance templates", "Managed instance groups",
          "Cloud DNS", "Load balancing", "Cloud Storage", "Cloud SQL", "Artifact Registry",
          "GKE clusters", "GKE node pools", "Cloud Run", "Cloud Build", "Secret Manager", "Cloud Monitoring"
        ]},
        { code: "9.4", title: "Advanced Terraform", items: [
          "Reusable GCP modules", "Multi-project provisioning", "Multi-region infrastructure",
          "Shared VPC provisioning", "Organization-level infrastructure", "Service account impersonation",
          "Remote state on GCS", "State locking with GCS backend", "State migration",
          "Terraform import blocks", "Terraform drift detection", "Dependency management",
          "Module testing", "Terratest", "Terraform Cloud", "HCP Terraform",
          "Policy as Code", "OPA", "Terraform security scanning", "Terraform CI/CD", "Infrastructure cost estimation"
        ]},
        { code: "9.5", title: "Other IaC Tools", items: [
          "Google Cloud Deployment Manager (legacy; migration awareness)",
          "Config Connector", "Pulumi", "Crossplane",
          "Terraform vs Config Connector", "Terraform vs Pulumi"
        ]},
        { code: "9.6", title: "Configuration Management", items: [
          "Ansible architecture", "Inventory", "Playbooks", "Tasks", "Handlers", "Variables", "Templates", "Roles",
          "Ansible Vault", "Dynamic inventory", "GCE integration", "GKE integration", "Terraform and Ansible integration"
        ]}
      ],
      projects: [
        "Create a GCP VPC using Terraform",
        "Provision Compute Engine instances",
        "Configure Cloud NAT",
        "Create GKE clusters using Terraform",
        "Provision Cloud Run services",
        "Build reusable GCP Terraform modules",
        "Configure GCS remote state",
        "Build multi-project staging and production infrastructure"
      ]
    },
    {
      id: "m10", num: "10", short: "Security", track: "must", phase: "protect",
      priority: "production", priorityLabel: "Production critical",
      title: "GCP Security & DevSecOps",
      note: "Identity, keys, perimeter, and pipeline gates",
      intro: "Least privilege, encryption, and security gates belong in the same design as the platform.",
      sections: [
        { code: "10.1", title: "GCP IAM Security", items: [
          "IAM principals", "Service accounts", "Custom roles", "Predefined roles",
          "IAM Conditions", "IAM Deny policies", "Organization policies",
          "Service account impersonation", "Workload Identity Federation", "Workload Identity for GKE",
          "Service account key management", "Key rotation", "Least privilege", "Cross-project IAM", "IAM auditing"
        ]},
        { code: "10.2", title: "Cloud KMS", items: [
          "Cloud KMS architecture", "Key rings", "Cryptographic keys", "Key versions",
          "Symmetric encryption", "Asymmetric encryption", "Customer-managed encryption keys", "Envelope encryption",
          "Key rotation", "Key destruction", "Key protection levels", "Software keys", "HSM-backed keys", "Cloud EKM",
          "CMEK integration", "Cloud Storage encryption", "Persistent disk encryption", "Cloud SQL encryption", "GKE secrets encryption",
          "KMS IAM permissions", "Encrypt and decrypt operations", "KMS auditing", "Key access troubleshooting"
        ]},
        { code: "10.3", title: "Security Services", items: [
          "Security Command Center", "Security Health Analytics", "Event Threat Detection", "Container Threat Detection",
          "Web Security Scanner", "Cloud Armor", "Cloud IDS", "VPC Service Controls", "Access Context Manager",
          "Certificate Authority Service", "Secret Manager", "Cloud Audit Logs", "Sensitive Data Protection",
          "Binary Authorization", "Assured Workloads", "Organization Policy Service"
        ]},
        { code: "10.4", title: "DevSecOps", items: [
          "DevSecOps architecture", "Shift-left security", "SAST", "DAST", "SCA",
          "Container image scanning", "Dependency scanning", "Secret scanning", "IaC scanning",
          "SBOM", "Vulnerability management", "Artifact signing", "Software supply chain security", "Pipeline security gates"
        ]},
        { code: "10.5", title: "Security Tools", items: [
          "SonarQube", "Trivy", "Checkov", "Gitleaks", "Snyk", "OWASP ZAP",
          "Grype", "Falco", "kube-bench", "kube-hunter", "OWASP Dependency-Check"
        ]}
      ],
      projects: [
        "Configure service account least privilege",
        "Implement Workload Identity Federation",
        "Configure Cloud KMS encryption",
        "Integrate Secret Manager with GKE",
        "Configure Cloud Armor",
        "Build a DevSecOps pipeline with Trivy and SonarQube",
        "Implement Security Command Center monitoring"
      ]
    },
    {
      id: "m11", num: "11", short: "Observability", track: "must", phase: "observe",
      priority: "high", priorityLabel: "High priority",
      title: "GCP Monitoring, Logging & Observability",
      note: "Metrics, logs, traces, and alerts across projects",
      intro: "See GKE, Cloud Run, and VMs from one place, and alert on symptoms you can act on.",
      sections: [
        { code: "11.1", title: "Cloud Monitoring", items: [
          "Cloud Monitoring architecture", "Metrics Explorer", "System metrics", "Custom metrics", "User-defined metrics",
          "Agent-based metrics", "Uptime checks", "Alerting policies", "Notification channels", "Dashboards",
          "SLO monitoring", "Service monitoring", "Metric scopes", "Multi-project monitoring",
          "Managed Service for Prometheus", "Monitoring API", "Alert troubleshooting"
        ]},
        { code: "11.2", title: "Cloud Logging", items: [
          "Cloud Logging architecture", "Log Explorer", "Log entries", "Log buckets", "Log sinks", "Log routers",
          "Log-based metrics", "Logs-based alerts", "Log exclusions", "Log retention", "Log analytics",
          "BigQuery log integration", "Cloud Storage log archival", "Centralized logging",
          "Audit logs", "Data Access logs", "Admin Activity logs", "System Event logs",
          "VPC Flow Logs", "Load Balancer logs", "GKE logs", "Cloud Run logs"
        ]},
        { code: "11.3", title: "Managed Service for Prometheus", items: [
          "Prometheus architecture", "PromQL", "Scrape configurations", "Managed collection", "Exporters", "Node Exporter",
          "Kubernetes monitoring", "Alerting rules", "Recording rules",
          "Managed Prometheus integration", "Grafana integration", "Prometheus troubleshooting"
        ]},
        { code: "11.4", title: "Grafana", items: [
          "Grafana installation", "Data sources", "Cloud Monitoring integration", "Prometheus integration",
          "Dashboard creation", "Dashboard variables", "Alerts", "Notification policies",
          "Dashboard provisioning", "Access control", "Multi-project monitoring"
        ]},
        { code: "11.5", title: "Centralized Logging", items: [
          "Fluent Bit", "Fluentd", "OpenTelemetry Collector",
          "Elasticsearch", "Logstash", "Kibana", "OpenSearch", "Loki",
          "Structured JSON logging", "Application logs", "Container logs", "Kubernetes logs",
          "Log aggregation", "Log correlation", "Log archival"
        ]},
        { code: "11.6", title: "Distributed Tracing", items: [
          "OpenTelemetry", "Trace context propagation", "Distributed tracing", "Spans and traces",
          "Cloud Trace", "Cloud Profiler", "Cloud Debugger concepts", "Application Performance Monitoring",
          "Latency analysis", "Service dependency analysis", "Root cause analysis"
        ]}
      ],
      projects: [
        "Monitor GKE using Cloud Monitoring",
        "Build custom Grafana dashboards",
        "Configure centralized logging for GCE instances",
        "Create Cloud Run alerting policies",
        "Implement Managed Prometheus",
        "Build application tracing using OpenTelemetry and Cloud Trace"
      ]
    },
    {
      id: "m12", num: "12", short: "Databases", track: "operate", phase: "data",
      priority: "core", priorityLabel: "Core",
      title: "GCP Databases & Storage",
      note: "Cloud SQL, Spanner, Firestore, and Cloud Storage",
      intro: "Choose the data store, keep it private, back it up, and know the cutover if you migrate.",
      sections: [
        { code: "12.1", title: "Cloud SQL", items: [
          "Cloud SQL architecture", "MySQL", "PostgreSQL", "SQL Server",
          "Database instances", "Database flags", "Database users",
          "Private IP", "Public IP", "Private Services Access", "Cloud SQL Auth Proxy", "Cloud SQL connectors",
          "High availability", "Read replicas", "Cross-region replicas",
          "Automated backups", "Point-in-time recovery", "Database maintenance", "Storage autoscaling",
          "Database monitoring", "Cloud SQL IAM authentication", "Cloud SQL troubleshooting"
        ]},
        { code: "12.2", title: "AlloyDB", items: [
          "AlloyDB architecture", "PostgreSQL compatibility", "Primary instances", "Read pools",
          "High availability", "Backups", "Replication", "Private connectivity",
          "Performance monitoring", "AlloyDB cost management"
        ]},
        { code: "12.3", title: "Cloud Spanner", items: [
          "Spanner architecture", "Distributed SQL", "Instances", "Databases",
          "Regional configuration", "Multi-region configuration", "Replication", "Strong consistency",
          "High availability", "Backups", "Monitoring", "Cost optimization"
        ]},
        { code: "12.4", title: "Firestore", items: [
          "Firestore architecture", "Collections", "Documents", "Queries", "Indexes", "Security rules",
          "Transactions", "Real-time listeners", "Backups", "Export and import", "Scaling", "Firestore monitoring"
        ]},
        { code: "12.5", title: "Bigtable", items: [
          "Bigtable architecture", "Instances", "Clusters", "Tables", "Column families", "Row keys",
          "Replication", "Backups", "Performance tuning"
        ]},
        { code: "12.6", title: "Cloud Storage", items: [
          "Storage buckets", "Objects", "Standard storage", "Nearline", "Coldline", "Archive",
          "Bucket lifecycle", "Versioning", "Retention policies", "Object holds",
          "Bucket IAM", "Uniform bucket-level access", "Signed URLs", "Static website hosting",
          "Cross-region replication", "Dual-region buckets", "Soft delete", "Object version recovery",
          "CMEK encryption", "Storage Transfer Service", "Storage cost optimization"
        ]},
        { code: "12.7", title: "Database Migration", items: [
          "Database Migration Service", "Database migration planning", "Schema migration",
          "MySQL migration", "PostgreSQL migration", "On-premises to GCP migration", "AWS to GCP migration",
          "Replication", "Cutover strategy", "Downtime minimization", "Rollback planning", "Database performance testing"
        ]}
      ],
      projects: [
        "Deploy private Cloud SQL",
        "Configure HA PostgreSQL",
        "Connect GKE to Cloud SQL",
        "Configure automated database backups",
        "Migrate MySQL to Cloud SQL",
        "Configure Cloud Storage lifecycle policies",
        "Build an application using Firestore"
      ]
    },
    {
      id: "m13", num: "13", short: "Serverless", track: "operate", phase: "data",
      priority: "core", priorityLabel: "Core",
      title: "GCP Serverless & Event-Driven Architecture",
      note: "Functions, Pub/Sub, Eventarc, and Workflows",
      intro: "Move work with events, retries, and dead-letter paths instead of a single long request.",
      sections: [
        { code: "13.1", title: "Cloud Functions", items: [
          "Cloud Functions architecture", "Cloud Functions 2nd gen",
          "Event triggers", "HTTP triggers", "Pub/Sub triggers", "Cloud Storage triggers", "Eventarc triggers",
          "Service accounts", "Environment variables", "Secrets", "Runtime configuration",
          "Concurrency", "Scaling", "Logging", "Monitoring", "Deployment", "Cloud Functions troubleshooting"
        ]},
        { code: "13.2", title: "Pub/Sub", items: [
          "Pub/Sub architecture", "Topics", "Subscriptions", "Push subscriptions", "Pull subscriptions",
          "Acknowledgment", "Message retention", "Dead-letter topics", "Ordering keys", "Message filtering",
          "Retry policies", "Exactly-once delivery features", "Authentication", "IAM", "Monitoring", "Pub/Sub troubleshooting"
        ]},
        { code: "13.3", title: "Eventarc", items: [
          "Event-driven architecture", "Event providers", "Event types", "Triggers", "Destinations",
          "Cloud Run integration", "Cloud Functions integration", "Pub/Sub integration",
          "Filtering", "Retry handling", "Event delivery", "Event monitoring"
        ]},
        { code: "13.4", title: "Workflows", items: [
          "Workflows architecture", "YAML configuration", "HTTP calls", "Service integrations", "Authentication",
          "Error handling", "Retry policies", "Parallel execution", "Subworkflows",
          "Execution monitoring", "Workflows with Cloud Run and Cloud Functions"
        ]},
        { code: "13.5", title: "API Management", items: [
          "API Gateway", "Apigee fundamentals", "API proxies", "API products", "API authentication",
          "OAuth 2.0", "JWT validation", "API keys", "Rate limiting", "Quotas",
          "API analytics", "API monitoring", "API security"
        ]}
      ],
      projects: [
        "Build Pub/Sub-based event processing",
        "Trigger Cloud Run using Eventarc",
        "Build an image processing workflow",
        "Automate infrastructure operations using Cloud Functions",
        "Build a serverless API using API Gateway"
      ]
    },
    {
      id: "m14", num: "14", short: "HA & DR", track: "operate", phase: "reliability",
      priority: "core", priorityLabel: "Core",
      title: "GCP Backup, High Availability & Disaster Recovery",
      note: "RTO, RPO, and a recovery you have tested",
      intro: "Spread failure across zones and regions, then prove restore and failover with a test.",
      sections: [
        { code: "14.1", title: "High Availability", items: [
          "HA architecture", "Regional architecture", "Multi-zone deployment", "Multi-region architecture",
          "Load balancing", "Regional managed instance groups", "Regional GKE clusters",
          "Cloud SQL HA", "Cross-region database replication", "Cloud Storage dual-region",
          "Failover architecture", "Stateless applications", "Health checks", "Automated recovery"
        ]},
        { code: "14.2", title: "Backup & Recovery", items: [
          "Persistent Disk snapshots", "Snapshot schedules", "Machine images", "Cloud Storage backups",
          "Cloud SQL backups", "Cloud SQL point-in-time recovery", "GKE Backup for GKE", "Backup and DR Service",
          "Cross-project backup", "Cross-region backup", "Backup retention", "Restore testing", "Recovery procedures"
        ]},
        { code: "14.3", title: "Disaster Recovery", items: [
          "Backup and restore strategy", "Pilot light", "Warm standby", "Multi-site architecture",
          "RTO", "RPO", "Recovery planning", "Disaster recovery testing",
          "Region failure", "Zone failure", "Database failure", "Infrastructure recreation",
          "Application failover", "DNS failover", "Business continuity"
        ]}
      ],
      projects: [
        "Build a multi-zone GKE architecture",
        "Configure Cloud SQL backups",
        "Configure cross-region Cloud Storage",
        "Create a GKE backup and recovery workflow",
        "Design a multi-region DR architecture",
        "Test application failover and recovery"
      ]
    },
    {
      id: "m15", num: "15", short: "FinOps", track: "operate", phase: "reliability",
      priority: "core", priorityLabel: "Core",
      title: "GCP Cost Optimization & FinOps",
      note: "See spend by project before the invoice surprises you",
      intro: "Export billing, attribute it, and remove idle compute, disks, and egress you do not need.",
      sections: [
        { code: "15.1", title: "Billing Fundamentals", items: [
          "Billing accounts", "Billing projects", "Billing export", "Cost breakdown", "Resource labels",
          "Cost allocation", "Budgets", "Budget alerts", "Billing reports", "BigQuery billing export",
          "Cost anomaly detection", "Pricing Calculator", "Cloud Billing API"
        ]},
        { code: "15.2", title: "Compute Cost Optimization", items: [
          "VM rightsizing", "Machine family selection", "Spot VMs", "Committed use discounts", "Resource reservations",
          "Idle VM detection", "Scheduled VM shutdown", "MIG autoscaling",
          "GKE node optimization", "GKE Autopilot cost analysis", "Cloud Run scaling optimization", "CPU and memory sizing"
        ]},
        { code: "15.3", title: "Storage Optimization", items: [
          "Persistent disk rightsizing", "Unattached disk cleanup", "Snapshot cleanup",
          "Cloud Storage lifecycle", "Storage class selection", "Log retention", "Backup retention",
          "Archive storage", "Database storage optimization"
        ]},
        { code: "15.4", title: "Network Cost Optimization", items: [
          "Network egress charges", "Cross-region data transfer", "Cross-zone traffic",
          "Cloud NAT cost", "Load balancer costs", "Cloud CDN caching",
          "Private Google Access", "VPC endpoint alternatives", "Traffic routing optimization"
        ]},
        { code: "15.5", title: "FinOps Operations", items: [
          "Monthly cost reports", "Cost forecasting", "Budget governance",
          "Project-level cost analysis", "Environment-level cost analysis", "Cost allocation tags",
          "Cost anomaly investigation", "Automated cleanup", "Cost optimization recommendations"
        ]}
      ],
      projects: [
        "Build a GCP cost dashboard using BigQuery",
        "Create automated VM shutdown",
        "Optimize GKE resource requests",
        "Implement Cloud Storage lifecycle",
        "Analyze Cloud NAT and network egress expenses"
      ]
    },
    {
      id: "m16", num: "16", short: "Governance", track: "senior", phase: "governance",
      priority: "senior", priorityLabel: "Enterprise",
      title: "GCP Security & Governance Architecture",
      note: "Organization-level security for enterprise environments",
      intro: "This module focuses on organization-level security: policy inheritance, service perimeters, findings, and audit evidence.",
      sections: [
        { code: "16.1", title: "Cloud Governance", items: [
          "Resource hierarchy", "Organization policies", "Organization Policy Constraints", "Custom organization policies",
          "IAM governance", "Folder-level controls", "Project-level controls", "Resource Manager",
          "Policy inheritance", "Centralized security administration", "Centralized audit logging"
        ]},
        { code: "16.2", title: "VPC Service Controls", items: [
          "Service perimeters", "Access levels", "Ingress policies", "Egress policies",
          "Restricted services", "Perimeter bridges", "Service perimeter troubleshooting",
          "Data exfiltration prevention", "Access Context Manager"
        ]},
        { code: "16.3", title: "Security Command Center", items: [
          "Security posture", "Security findings", "Vulnerability detection", "Misconfiguration detection",
          "Threat detection", "Asset inventory", "Risk prioritization", "Security dashboards",
          "Automated remediation", "Security integrations"
        ]},
        { code: "16.4", title: "Compliance", items: [
          "Cloud Audit Logs", "Admin Activity", "Data Access", "System Event", "Policy Denied logs",
          "Asset Inventory", "Compliance reporting", "Encryption requirements", "Data residency",
          "Access reviews", "Audit evidence", "Security policy enforcement"
        ]}
      ],
      projects: [
        "Design a secure multi-project GCP organization",
        "Implement organization policies",
        "Configure VPC Service Controls",
        "Centralize audit logs",
        "Build a Security Command Center response workflow"
      ]
    },
    {
      id: "m17", num: "17", short: "Automation", track: "operate", phase: "automation",
      priority: "core", priorityLabel: "Core",
      title: "Python, Bash & GCP Automation",
      note: "Client libraries and gcloud when the console is the wrong tool",
      intro: "Script inventories, shutdowns, and reports with Application Default Credentials and impersonation instead of long-lived keys.",
      sections: [
        { code: "17.1", title: "Python Fundamentals", items: [
          "Variables", "Data types", "Lists and dictionaries", "Conditional statements", "Loops", "Functions", "Classes",
          "Exception handling", "File handling", "JSON and YAML", "Regular expressions",
          "Logging", "Virtual environments", "Modules and packages"
        ]},
        { code: "17.2", title: "Python for DevOps", items: [
          "OS module", "Subprocess module", "Requests", "Paramiko", "PyYAML", "JSON processing",
          "REST API integration", "SSH automation", "Linux automation", "Log analysis",
          "Report generation", "Error handling", "Scheduled automation"
        ]},
        { code: "17.3", title: "Google Cloud Python SDK", items: [
          "Google Cloud client libraries", "Authentication", "Application Default Credentials",
          "Service account authentication", "Service account impersonation",
          "Compute Engine API", "Cloud Storage API", "Cloud Logging API", "Cloud Monitoring API",
          "GKE API", "Cloud Run API", "Cloud SQL Admin API", "IAM API", "Resource Manager API",
          "API pagination", "Retry handling", "Quota management"
        ]},
        { code: "17.4", title: "gcloud Automation", items: [
          "Bash automation", "gcloud scripting", "Project switching", "Service enablement",
          "VM automation", "GKE automation", "Cloud Run deployment", "Artifact Registry automation",
          "Billing reports", "Resource cleanup", "Cloud Scheduler integration"
        ]},
        { code: "17.5", title: "Advanced Automation", items: [
          "Cloud Functions automation", "Cloud Run Jobs", "Cloud Scheduler", "Pub/Sub", "Workflows", "Eventarc",
          "Automated recovery", "Infrastructure reporting", "Slack and Microsoft Teams notifications",
          "Scheduled cleanup", "Resource inventory automation"
        ]}
      ],
      projects: [
        "Automate VM start and stop",
        "Create a GCP resource inventory using Python",
        "Generate daily GCP billing reports",
        "Automate Cloud Storage backup",
        "Create a GKE health-check automation",
        "Build automated infrastructure reporting"
      ]
    },
    {
      id: "m18", num: "18", short: "Operations", track: "operate", phase: "automation",
      priority: "core", priorityLabel: "Core",
      title: "Google Cloud Operations & Systems Management",
      note: "Patch, alert, and remediate as a system",
      intro: "Run the fleet with VM Manager, scheduled jobs, and runbooks instead of one-off SSH sessions.",
      sections: [
        { code: "18.1", title: "Operations Management", items: [
          "Cloud Operations Suite", "Cloud Monitoring", "Cloud Logging", "Cloud Trace", "Cloud Profiler",
          "Error Reporting", "Uptime Checks", "Alerting", "Incident management", "SLO monitoring", "Operational dashboards"
        ]},
        { code: "18.2", title: "OS & VM Management", items: [
          "OS Config", "VM Manager", "Patch management", "OS inventory", "Guest policies", "OS policies",
          "Startup scripts", "Shutdown scripts", "Automated updates", "VM health monitoring",
          "Remote troubleshooting", "Serial console"
        ]},
        { code: "18.3", title: "Operational Automation", items: [
          "Cloud Scheduler", "Cloud Functions", "Cloud Run Jobs", "Workflows", "Pub/Sub", "Eventarc",
          "Automated remediation", "Scheduled backups", "Automated patching", "Resource cleanup",
          "Health-check automation", "Operational runbooks"
        ]}
      ],
      projects: [
        "Automate GCE patch management",
        "Build automated VM health monitoring",
        "Create scheduled backup automation",
        "Configure operational alerts",
        "Build automated incident notifications"
      ]
    },
    {
      id: "m19", num: "19", short: "Microservices", track: "operate", phase: "architecture",
      priority: "core", priorityLabel: "Core",
      title: "Microservices & Production Application Architecture",
      note: "GKE, Cloud Run, and how services talk",
      intro: "Split a system into services with authentication, routing, and a canary path on GKE or Cloud Run.",
      sections: [
        { code: "19.1", title: "Microservices Fundamentals", items: [
          "Monolithic vs microservices architecture", "Service decomposition", "API communication",
          "Synchronous vs asynchronous communication", "REST APIs", "gRPC", "WebSockets",
          "Service discovery", "API Gateway", "Service-to-service communication", "Distributed configuration",
          "Circuit breaker", "Retry and timeout", "Rate limiting", "Idempotency", "Event-driven architecture"
        ]},
        { code: "19.2", title: "GCP Microservices Services", items: [
          "GKE", "Cloud Run", "Cloud Functions", "Artifact Registry", "Cloud Load Balancing", "Cloud DNS",
          "Cloud SQL", "Memorystore", "Pub/Sub", "Eventarc", "Cloud Service Mesh", "Apigee",
          "Secret Manager", "Cloud Monitoring"
        ]},
        { code: "19.3", title: "Cloud Service Mesh", items: [
          "Service mesh fundamentals", "Sidecar architecture", "Envoy proxy", "Service discovery",
          "Traffic management", "mTLS", "Service authentication", "Authorization policies",
          "Traffic splitting", "Canary deployments", "Observability",
          "Cloud Service Mesh architecture and deployment models"
        ]},
        { code: "19.4", title: "Production Architecture", items: [
          "Three-tier architecture", "Microservices architecture", "Stateless applications", "Multi-tenant applications",
          "Multi-environment deployment", "API routing", "Reverse proxy", "SSL management",
          "Database connectivity", "Cache management", "Secrets management", "Application scaling",
          "High availability", "Zero-downtime deployment", "Rollback and recovery"
        ]}
      ],
      projects: [
        "Deploy a MERN application on GKE",
        "Deploy five microservices using separate namespaces",
        "Deploy backend services on Cloud Run",
        "Configure API Gateway and Cloud Load Balancing",
        "Implement service-to-service authentication",
        "Configure canary deployment"
      ]
    },
    {
      id: "m20", num: "20", short: "Architecture", track: "senior", phase: "architecture",
      priority: "senior", priorityLabel: "Senior-level",
      title: "GCP Architecture Design & Well-Architected Framework",
      note: "Senior-level preparation",
      intro: "Turn requirements into a design you can defend: network, identity, delivery, cost, and failure modes.",
      sections: [
        { code: "20.1", title: "Google Cloud Architecture Framework", items: [
          "Operational Excellence", "Security, Privacy and Compliance", "Reliability",
          "Performance Optimization", "Cost Optimization", "Sustainability",
          "Architecture reviews", "Risk identification", "Architecture documentation"
        ]},
        { code: "20.2", title: "Enterprise Architecture", items: [
          "Multi-project architecture",
          "Multi-account equivalent governance through organizations and projects",
          "Shared VPC architecture", "Hub-and-spoke architecture",
          "Centralized networking", "Centralized logging", "Centralized monitoring", "Centralized security",
          "Shared services", "Production and non-production separation", "Organization policies", "IAM governance"
        ]},
        { code: "20.3", title: "Architecture Patterns", items: [
          "Three-tier architecture", "Highly available architecture", "Fault-tolerant architecture",
          "Multi-region architecture", "Active-active architecture", "Active-passive architecture",
          "Serverless architecture", "Microservices architecture", "Event-driven architecture",
          "Hybrid cloud architecture", "Multi-cloud architecture", "Container-based architecture",
          "Immutable infrastructure", "Disaster recovery architecture"
        ]},
        { code: "20.4", title: "Production Architecture Design", items: [
          "Requirement gathering", "Resource sizing", "VPC planning", "Subnet design", "IAM design",
          "Security architecture", "CI/CD architecture", "Monitoring architecture", "Backup architecture",
          "Disaster recovery planning", "Cost estimation", "Capacity planning",
          "Scalability", "Performance optimization", "Architecture diagrams", "Failure analysis"
        ]}
      ],
      projects: [
        "Design a production GCP three-tier architecture",
        "Design enterprise multi-project infrastructure",
        "Design a regional and multi-region GKE architecture",
        "Design a secure microservices platform",
        "Create architecture diagrams and cost estimates"
      ]
    },
    {
      id: "m21", num: "21", short: "SRE", track: "senior", phase: "senior",
      priority: "sre", priorityLabel: "SRE",
      title: "SRE – Site Reliability Engineering",
      note: "Error budgets, incidents, and tested reliability",
      intro: "Own reliability with explicit objectives, a calm incident process, and work that removes toil.",
      sections: [
        { code: "21.1", title: "SRE Fundamentals", items: [
          "SRE concepts", "DevOps vs SRE", "Reliability engineering", "Availability", "Fault tolerance",
          "Error budgets", "Toil reduction", "Operational excellence", "Production ownership"
        ]},
        { code: "21.2", title: "SLI, SLO & SLA", items: [
          "Service Level Indicators", "Service Level Objectives", "Service Level Agreements",
          "Availability calculations", "Latency", "Throughput", "Error rates", "Saturation",
          "Error budget policies", "SLO monitoring", "Google Cloud Service Monitoring"
        ]},
        { code: "21.3", title: "Incident Management", items: [
          "Incident classification", "Severity levels", "Incident response", "On-call rotations", "Escalation policies",
          "Incident communication", "Root cause analysis", "Five Whys", "Blameless postmortems",
          "Corrective action plans", "Runbooks", "Playbooks"
        ]},
        { code: "21.4", title: "Reliability Engineering", items: [
          "Chaos engineering", "Failure injection", "Load testing", "Stress testing", "Capacity planning",
          "Resilience testing", "Graceful degradation", "Fault isolation", "Automated recovery", "Reliability dashboards"
        ]},
        { code: "21.5", title: "Performance Testing", items: [
          "Load testing", "Stress testing", "Spike testing", "Endurance testing",
          "JMeter", "k6", "Locust", "API performance testing", "Database performance testing", "Application profiling"
        ]}
      ],
      projects: [
        "Define SLOs for a GKE application",
        "Build incident management runbooks",
        "Perform load testing using k6",
        "Simulate GKE node failures",
        "Build an SRE monitoring dashboard"
      ]
    },
    {
      id: "m22", num: "22", short: "Platform", track: "senior", phase: "senior",
      priority: "platform", priorityLabel: "Senior track",
      title: "Platform Engineering & Advanced DevOps",
      note: "Toward senior DevOps, platform, and infrastructure roles",
      intro: "This is an important area if you want to progress toward Senior DevOps Engineer, Platform Engineer, or Cloud Infrastructure Engineer roles.",
      sections: [
        { code: "22.1", title: "Platform Engineering", items: [
          "Platform engineering fundamentals", "Internal Developer Platform (IDP)", "Developer self-service",
          "Golden paths", "Infrastructure provisioning portals", "Service catalogs", "Application templates",
          "Environment provisioning", "Developer experience", "Multi-tenancy", "Platform governance", "Infrastructure automation"
        ]},
        { code: "22.2", title: "Platform Engineering Tools", items: [
          "Backstage", "Crossplane", "Terraform", "Config Connector", "Argo CD", "Flux CD", "Helm",
          "Kubernetes", "Docker", "GitHub Actions", "Jenkins",
          "External Secrets Operator", "cert-manager", "External DNS"
        ]},
        { code: "22.3", title: "Advanced DevOps Concepts", items: [
          "GitOps", "DevSecOps", "ChatOps", "Policy as Code", "Infrastructure as Code",
          "Monitoring as Code", "Security as Code", "Testing as Code",
          "FinOps", "SRE", "Chaos Engineering", "Progressive delivery", "Feature flags", "Automated remediation"
        ]},
        { code: "22.4", title: "Self-Service Deployment Platform", items: [
          "GitHub repository integration", "GitHub webhooks", "Automatic build detection",
          "React/Vite deployment", "Next.js deployment", "Node.js deployment", "Docker-based builds",
          "Cloud Build integration", "Artifact Registry integration", "Cloud Run deployment", "GKE deployment",
          "Environment variables", "Secret management", "Custom domains", "SSL automation",
          "Build logs", "Deployment logs", "Deployment history", "Rollback", "Resource monitoring", "Multi-user RBAC"
        ]}
      ],
      projects: [
        "Build a self-service deployment platform on GCP, similar to Vercel, Coolify, or EasyPanel"
      ]
    },
    {
      id: "m23", num: "23", short: "Scenarios", track: "practice", phase: "practice",
      priority: "interview", priorityLabel: "Interview",
      title: "Real-World GCP Production Scenarios",
      note: "Explain how you solve the problem",
      intro: "Prepare these scenarios for interviews. At four years, explain how you solve the production problem, not only what the service is called.",
      layout: "scenarios",
      sections: [
        { code: "23.1", title: "Compute Engine Scenarios", items: [
          "VM is running but SSH is not working.",
          "VM has high CPU utilization.",
          "VM disk is full.",
          "VM has high memory utilization.",
          "VM cannot access the internet.",
          "How do you connect to a private VM?",
          "How do you migrate a VM to another region?",
          "How do you resize a persistent disk?",
          "VM is unexpectedly stopped.",
          "How do you recover a failed VM?"
        ]},
        { code: "23.2", title: "GCP Networking Scenarios", items: [
          "GKE pods cannot access external APIs.",
          "Cloud NAT is not providing outbound connectivity.",
          "Static external IP is not working.",
          "Load balancer returns 502 or 503.",
          "Cloud DNS is not resolving.",
          "VPC peering is not allowing communication.",
          "Shared VPC service project cannot access the network.",
          "Private Google Access is not working.",
          "How do you troubleshoot firewall rules?",
          "How do you connect AWS and GCP privately?"
        ]},
        { code: "23.3", title: "GKE Scenarios", items: [
          "Pod is in CrashLoopBackOff.",
          "Pod is in ImagePullBackOff.",
          "Pod is stuck in Pending.",
          "Pod is getting OOMKilled.",
          "Node is NotReady.",
          "Gateway is not routing traffic.",
          "HTTPRoute is not working.",
          "Load balancer health checks are failing.",
          "HPA is not scaling.",
          "How do you upgrade GKE without downtime?",
          "How do you manage secrets securely?",
          "How do you troubleshoot Workload Identity?",
          "How do you fix IP exhaustion?",
          "How do you recover a failed deployment?",
          "How do you design multi-zone GKE?"
        ]},
        { code: "23.4", title: "Cloud Run Scenarios", items: [
          "Cloud Run application returns 503.",
          "Cloud Run container fails to start.",
          "Cloud Run is experiencing cold starts.",
          "Cloud Run cannot access Cloud SQL.",
          "Cloud Run needs a static outbound IP.",
          "Cloud Run cannot access Secret Manager.",
          "Cloud Run is scaling unexpectedly.",
          "How do you deploy without downtime?",
          "How do you split traffic between revisions?",
          "How do you roll back a deployment?"
        ]},
        { code: "23.5", title: "CI/CD Scenarios", items: [
          "Cloud Build pipeline fails.",
          "GitHub Actions cannot authenticate to GCP.",
          "Artifact Registry permission denied.",
          "GKE deployment fails.",
          "Cloud Run deployment fails.",
          "How do you deploy multiple environments?",
          "How do you implement automated rollback?",
          "How do you implement deployment approval?",
          "How do you manage pipeline secrets?",
          "How do you reduce build time?"
        ]},
        { code: "23.6", title: "Terraform Scenarios", items: [
          "Terraform state becomes corrupted.",
          "Multiple engineers run Terraform simultaneously.",
          "Manual changes cause infrastructure drift.",
          "Terraform wants to recreate an existing VM.",
          "How do you import existing GCP resources?",
          "How do you manage multiple projects?",
          "How do you implement remote state on GCS?",
          "How do you build reusable Terraform modules?",
          "How do you manage secrets?",
          "How do you automate Terraform deployment?"
        ]},
        { code: "23.7", title: "Security & Monitoring Scenarios", items: [
          "Service account receives permission denied.",
          "Cloud KMS decrypt permission fails.",
          "How do you identify unauthorized access?",
          "How do you detect leaked service account keys?",
          "How do you monitor GKE?",
          "Cloud Monitoring alerts are not triggering.",
          "Cloud Logging is missing application logs.",
          "How do you detect vulnerable container images?",
          "How do you secure a public application?",
          "How do you investigate suspicious network activity?"
        ]}
      ],
      projects: []
    },
    {
      id: "m24", num: "24", short: "Projects", track: "practice", phase: "practice",
      priority: "hands-on", priorityLabel: "Hands-on",
      title: "Hands-on GCP Production Projects",
      note: "Build them to show production-level skill",
      intro: "Build these projects to demonstrate actual production-level skills. Document the architecture, implementation, monitoring, security, and recovery.",
      layout: "capstones",
      sections: [],
      capstones: [
        { title: "GCP Three-Tier Architecture", items: [
          "Custom VPC", "Public and private subnets", "Cloud Load Balancing",
          "Compute Engine MIG", "Cloud SQL", "Cloud DNS and SSL"
        ]},
        { title: "Production GKE Cluster", items: [
          "Regional private cluster", "Five namespaces", "Multiple microservices",
          "Gateway API and HTTPRoutes", "Static public IP", "HPA and autoscaling"
        ]},
        { title: "Complete GCP CI/CD", items: [
          "GitHub integration", "Cloud Build", "Artifact Registry",
          "Cloud Run", "Staging and production", "Automated rollback"
        ]},
        { title: "Terraform Automation", items: [
          "VPC modules", "GKE modules", "Cloud SQL modules",
          "GCS remote state", "Multi-project provisioning", "Terraform CI/CD"
        ]},
        { title: "Monitoring & Observability", items: [
          "Cloud Monitoring", "Cloud Logging", "Prometheus", "Grafana", "OpenTelemetry", "Alerting and dashboards"
        ]},
        { title: "GCP Security Architecture", items: [
          "IAM and service accounts", "Workload Identity", "Cloud KMS",
          "Secret Manager", "Cloud Armor", "Security Command Center"
        ]},
        { title: "Disaster Recovery", items: [
          "Multi-zone GKE", "Cloud SQL backup", "Cross-region storage",
          "Backup and DR", "Failover", "RTO and RPO testing"
        ]},
        { title: "Developer Deployment Platform", items: [
          "GitHub integration", "Automated builds", "Cloud Run and GKE",
          "Custom domains", "SSL automation", "Logs, monitoring, and rollback"
        ]}
      ]
    }
  ]
};
