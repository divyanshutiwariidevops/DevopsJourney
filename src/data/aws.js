export const SYLLABUS = {
  outcomes: [
    "Design production-ready AWS architecture.",
    "Build end-to-end CI/CD pipelines.",
    "Manage Docker and Kubernetes (EKS).",
    "Implement Infrastructure as Code using Terraform and CloudFormation.",
    "Handle production incidents and troubleshoot infrastructure.",
    "Implement security, monitoring, backup, and disaster recovery.",
    "Optimize AWS infrastructure costs.",
    "Handle real-world DevOps scenarios and technical interviews."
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
    { id: "cloud", label: "Cloud core" },
    { id: "delivery", label: "Delivery" },
    { id: "containers", label: "Containers" },
    { id: "platform", label: "Platform" },
    { id: "protect", label: "Protect" },
    { id: "data", label: "Data & events" },
    { id: "reliability", label: "Reliability" },
    { id: "architecture", label: "Architecture" },
    { id: "automation", label: "Automation" },
    { id: "senior", label: "Senior" },
    { id: "practice", label: "Practice" }
  ],
  modules: [
    {
      id: "m1", num: "01", short: "Linux", track: "must", phase: "foundations",
      priority: "must", priorityLabel: "Must be strong",
      title: "Linux Administration & Operating System",
      note: "Foundation for 4-year experience",
      intro: "Linux is the operating system under EC2, containers, and Kubernetes nodes. Be able to administer it, script it, and troubleshoot it under pressure.",
      sections: [
        { code: "1.1", title: "Linux Fundamentals", items: [
          "Linux architecture and components",
          "Linux distributions: Ubuntu, Amazon Linux 2, Amazon Linux 2023, RHEL",
          "Kernel, shell, terminal, and system calls",
          "Linux boot process",
          "GRUB and systemd",
          "Runlevels and system targets",
          "File system hierarchy (FHS)",
          "Absolute and relative paths",
          "Hard links and soft links",
          "Inodes and file descriptors",
          "Mount points and partitions"
        ]},
        { code: "1.2", title: "Linux Commands", items: [
          "File management: ls, cp, mv, rm, find, locate",
          "File viewing: cat, less, more, head, tail",
          "Text processing: grep, awk, sed, cut, sort, uniq",
          "File permissions: chmod, chown, chgrp, umask",
          "Process management: ps, top, htop, kill, pkill, nice",
          "Disk management: df, du, lsblk, fdisk, mount",
          "Memory: free, vmstat, sar",
          "Networking: ip, ss, netstat, curl, wget, nc, dig",
          "Archive management: tar, gzip, zip, unzip",
          "User management: useradd, usermod, userdel, passwd",
          "Package management: apt, yum, dnf"
        ]},
        { code: "1.3", title: "Advanced Linux Administration", items: [
          "SSH authentication and key management",
          "SSH agent and SSH configuration",
          "Sudoers configuration",
          "Cron jobs and systemd timers",
          "System services management",
          "Log management using journalctl",
          "Log rotation using logrotate",
          "Environment variables",
          "Kernel parameters using sysctl",
          "Swap management",
          "Disk partitioning and LVM",
          "Filesystem troubleshooting",
          "NFS mounting",
          "File descriptor limits",
          "Ulimits",
          "Resource utilization troubleshooting",
          "Linux performance tuning"
        ]},
        { code: "1.4", title: "Linux Troubleshooting", items: [
          "High CPU utilization",
          "High memory utilization",
          "Disk full issues",
          "Inode exhaustion",
          "Zombie and orphan processes",
          "Application process crashes",
          "SSH connection failures",
          "Permission denied errors",
          "Port already in use",
          "Network connectivity problems",
          "DNS resolution failures",
          "Service startup failures",
          "Out-of-memory (OOM) errors"
        ]},
        { code: "1.5", title: "Bash Scripting", items: [
          "Variables and data types",
          "Input and output",
          "Conditional statements",
          "Loops",
          "Functions",
          "Arrays",
          "Exit codes",
          "Positional arguments",
          "Command-line arguments",
          "Error handling",
          "Logging",
          "Debugging with bash -x",
          "Cron-based automation",
          "API calls using curl",
          "JSON processing using jq",
          "AWS CLI integration",
          "Automated backup scripts",
          "Server health-check scripts",
          "Disk monitoring scripts"
        ]}
      ],
      projects: [
        "Automated server health monitoring",
        "Automated disk cleanup script",
        "Linux log rotation and backup",
        "CPU and memory alert script",
        "Automated service restart script"
      ]
    },
    {
      id: "m2", num: "02", short: "Networking", track: "must", phase: "foundations",
      priority: "must", priorityLabel: "Must be strong",
      title: "Networking Fundamentals",
      note: "Packets, DNS, TLS, and the path a request takes",
      intro: "Production incidents are often network incidents. Know the models, the protocols, and the commands you will use on a live host.",
      sections: [
        { code: "2.1", title: "Networking Basics", items: [
          "OSI model – all 7 layers",
          "TCP/IP model",
          "TCP vs UDP",
          "IPv4 and IPv6",
          "Public and private IP addresses",
          "Static and dynamic IP",
          "Subnetting and CIDR",
          "Network classes",
          "Default gateway",
          "Routing and switching",
          "NAT and PAT",
          "DNS resolution",
          "DHCP",
          "ARP",
          "ICMP",
          "MTU and MSS"
        ]},
        { code: "2.2", title: "Networking Protocols", items: [
          "HTTP and HTTPS",
          "SSH",
          "FTP and SFTP",
          "SMTP",
          "DNS",
          "TLS/SSL",
          "TCP handshake",
          "TCP connection termination",
          "WebSocket",
          "gRPC basics",
          "Load balancing concepts"
        ]},
        { code: "2.3", title: "Advanced Networking", items: [
          "Reverse proxy vs forward proxy",
          "Layer 4 vs Layer 7 load balancing",
          "SSL termination",
          "TLS certificates and certificate chains",
          "DNS records: A, AAAA, CNAME, MX, TXT, NS, SRV",
          "DNS propagation and TTL",
          "Network troubleshooting using tcpdump",
          "Packet analysis using Wireshark",
          "Firewall concepts",
          "Port forwarding",
          "Network latency",
          "Packet loss",
          "Routing tables"
        ]},
        { code: "2.4", title: "Important Commands", items: [
          "ping", "traceroute", "mtr", "nslookup", "dig", "curl", "telnet", "nc", "tcpdump", "ss", "ip route", "iptables", "ufw"
        ]}
      ],
      projects: [
        "Configure Nginx reverse proxy",
        "Configure HTTPS using Let's Encrypt",
        "Troubleshoot DNS resolution",
        "Analyze network traffic using tcpdump",
        "Configure Linux firewall rules"
      ]
    },
    {
      id: "m3", num: "03", short: "AWS Core", track: "must", phase: "cloud",
      priority: "high", priorityLabel: "High priority",
      title: "AWS Core Services",
      note: "Account, identity, compute, storage, network, and edge",
      intro: "This is the service map you design from. Know how each building block behaves in production, not only what it is called.",
      sections: [
        { code: "3.1", title: "AWS Fundamentals", items: [
          "AWS global infrastructure",
          "Regions and Availability Zones",
          "Edge locations",
          "AWS Shared Responsibility Model",
          "AWS Well-Architected Framework",
          "AWS account structure",
          "AWS Organizations",
          "Service Control Policies (SCP)",
          "AWS Control Tower basics",
          "AWS Management Console",
          "AWS CLI",
          "AWS SDK",
          "AWS CloudShell",
          "AWS Free Tier and billing fundamentals"
        ]},
        { code: "3.2", title: "IAM – Identity and Access Management", items: [
          "IAM users", "IAM groups", "IAM roles", "IAM policies",
          "Managed policies", "Inline policies", "Resource-based policies", "Identity-based policies",
          "Trust policies", "Permission boundaries", "IAM policy evaluation logic",
          "Explicit deny vs allow", "Cross-account IAM roles", "AssumeRole", "STS", "MFA",
          "Access keys", "IAM Identity Center", "Least privilege principle",
          "Service-linked roles", "IAM Access Analyzer", "IAM credential reports"
        ]},
        { code: "3.3", title: "EC2 – Elastic Compute Cloud", items: [
          "EC2 instance types", "Instance families", "AMI", "Launch templates",
          "Launch configurations (legacy)", "Instance purchasing options",
          "On-Demand instances", "Reserved Instances", "Savings Plans", "Spot Instances",
          "EC2 user data", "Instance metadata", "IMDSv2",
          "EBS volumes", "Instance store", "EBS snapshots", "AMI creation",
          "ENI", "Elastic IP", "Placement groups", "EC2 Auto Recovery",
          "EC2 hibernation", "EC2 monitoring", "EC2 instance lifecycle", "EC2 security hardening"
        ]},
        { code: "3.4", title: "EBS – Elastic Block Store", items: [
          "General Purpose SSD", "Provisioned IOPS SSD", "Throughput Optimized HDD", "Cold HDD",
          "Volume attachment", "Volume resizing", "Snapshot lifecycle", "Snapshot sharing",
          "Encryption with KMS", "Multi-volume snapshots", "EBS performance optimization"
        ]},
        { code: "3.5", title: "S3 – Simple Storage Service", items: [
          "Buckets and objects", "Bucket policies", "ACLs and Object Ownership", "Versioning",
          "Lifecycle policies", "Storage classes",
          "Standard, Intelligent-Tiering, Standard-IA", "One Zone-IA",
          "Glacier Instant Retrieval", "Glacier Flexible Retrieval", "Glacier Deep Archive",
          "Static website hosting", "S3 replication", "Cross-Region Replication", "Same-Region Replication",
          "S3 event notifications", "Multipart upload", "Pre-signed URLs", "S3 Transfer Acceleration",
          "S3 Object Lock", "MFA Delete", "Server-side encryption", "SSE-S3, SSE-KMS, SSE-C",
          "S3 Access Points", "S3 Block Public Access", "S3 Storage Lens", "S3 Inventory",
          "S3 data protection and recovery"
        ]},
        { code: "3.6", title: "VPC – Virtual Private Cloud", items: [
          "VPC architecture", "CIDR allocation", "Public subnets", "Private subnets", "Route tables",
          "Internet Gateway", "NAT Gateway", "NAT Instance", "Elastic IP",
          "Security Groups", "Network ACL", "VPC peering", "Transit Gateway",
          "VPC endpoints", "Gateway endpoints", "Interface endpoints", "PrivateLink",
          "Flow Logs", "VPC DNS", "DHCP options sets",
          "VPN connections", "Site-to-Site VPN", "Client VPN", "Direct Connect",
          "Egress-only Internet Gateway", "Network Firewall", "VPC traffic routing"
        ]},
        { code: "3.7", title: "Load Balancing", items: [
          "Application Load Balancer (ALB)", "Network Load Balancer (NLB)",
          "Gateway Load Balancer (GWLB)", "Classic Load Balancer (legacy)",
          "Target groups", "Health checks", "Listener rules",
          "Path-based routing", "Host-based routing", "Weighted routing",
          "Sticky sessions", "Cross-zone load balancing", "SSL/TLS termination",
          "ALB with Auto Scaling", "NLB with static IP", "Load balancer troubleshooting"
        ]},
        { code: "3.8", title: "Auto Scaling", items: [
          "Auto Scaling groups", "Launch templates", "Minimum, maximum, desired capacity",
          "Dynamic scaling", "Target tracking scaling", "Step scaling", "Scheduled scaling", "Predictive scaling",
          "Lifecycle hooks", "Instance refresh", "Health checks", "Scale-in protection",
          "Warm pools", "Cooldown periods"
        ]},
        { code: "3.9", title: "Route 53", items: [
          "Hosted zones", "Public hosted zones", "Private hosted zones",
          "A, AAAA, CNAME, MX, TXT records", "Alias records", "Routing policies",
          "Simple routing", "Weighted routing", "Latency-based routing", "Failover routing",
          "Geolocation routing", "Geoproximity routing", "Multivalue answer routing",
          "Health checks", "DNS failover", "Domain registration", "DNS troubleshooting"
        ]},
        { code: "3.10", title: "Other Important AWS Services", items: [
          "CloudFront", "ACM", "Lambda", "API Gateway", "SNS", "SQS", "SES",
          "EventBridge", "Step Functions", "EFS", "FSx", "RDS", "Aurora",
          "DynamoDB", "ElastiCache", "Secrets Manager", "Systems Manager",
          "Parameter Store", "AWS Backup"
        ]}
      ],
      projects: [
        "Deploy a three-tier application using EC2, ALB, RDS and VPC",
        "Deploy React/Vite frontend on S3 and CloudFront",
        "Configure Route 53 and ACM HTTPS",
        "Configure EC2 Auto Scaling",
        "Implement S3 backup and lifecycle management"
      ]
    },
    {
      id: "m4", num: "04", short: "Git", track: "must", phase: "delivery",
      priority: "must", priorityLabel: "Must be strong",
      title: "Git & Version Control",
      note: "History, branching, recovery, and the platforms around Git",
      intro: "You will be asked to recover a bad production commit, explain rebase versus merge, and protect the default branch. Treat Git as an operational tool.",
      sections: [
        { code: "4.1", title: "Git Fundamentals", items: [
          "What is Git?", "Git architecture", "Distributed version control",
          "Git installation and configuration", "Git working directory", "Staging area",
          "Local repository", "Remote repository", "Git object model",
          "Git HEAD", "Git references", ".gitignore", ".gitconfig"
        ]},
        { code: "4.2", title: "Git Commands", items: [
          "git init", "git clone", "git add", "git commit", "git push", "git pull", "git fetch",
          "git status", "git log", "git diff", "git show", "git reset", "git revert",
          "git stash", "git cherry-pick", "git clean", "git tag", "git reflog", "git remote"
        ]},
        { code: "4.3", title: "Branching & Merging", items: [
          "Branch creation and deletion", "Branch switching", "Feature branches",
          "Main and develop branches", "Git merge", "Fast-forward merge", "Three-way merge",
          "Merge conflicts", "Rebase vs merge", "Interactive rebase", "Squash commits",
          "Branch protection", "Pull requests", "Code reviews", "Release branches", "Hotfix branches"
        ]},
        { code: "4.4", title: "Advanced Git", items: [
          "Git hooks", "Pre-commit hooks", "Git submodules", "Git LFS", "Git bisect", "Git blame",
          "Git worktree", "Signed commits", "GPG signing", "Repository migration", "Repository backup",
          "Git garbage collection", "Large repository optimization",
          "Recover deleted commits", "Undo incorrect production commits"
        ]},
        { code: "4.5", title: "Git Platforms", items: [
          "GitHub", "GitLab", "Bitbucket", "GitHub Organizations", "GitHub Teams",
          "GitHub Actions", "GitLab CI/CD", "GitHub self-hosted runners", "GitLab self-managed basics",
          "Webhooks", "Deploy keys", "Personal access tokens", "Repository permissions"
        ]}
      ],
      projects: [
        "Implement GitFlow branching strategy",
        "Configure branch protection and pull request reviews",
        "Configure GitHub Actions triggers",
        "Recover accidentally deleted commits",
        "Build a repository release and tagging workflow"
      ]
    },
    {
      id: "m5", num: "05", short: "CI/CD", track: "must", phase: "delivery",
      priority: "very-high", priorityLabel: "Very high priority",
      title: "CI/CD – Continuous Integration & Continuous Deployment",
      note: "Jenkins, GitHub Actions, GitLab, and AWS-native pipelines",
      intro: "A four-year DevOps engineer owns the path from commit to production: build, test, scan, deploy, approve, and roll back.",
      sections: [
        { code: "5.1", title: "CI/CD Fundamentals", items: [
          "What is CI?", "What is Continuous Delivery?", "What is Continuous Deployment?",
          "CI/CD architecture", "Build automation", "Test automation", "Deployment automation",
          "Pipeline stages", "Pipeline triggers", "Webhooks", "Artifacts", "Build agents", "Runners",
          "Deployment strategies", "Pipeline security", "Pipeline optimization"
        ]},
        { code: "5.2", title: "Jenkins", items: [
          "Jenkins architecture", "Jenkins master/controller", "Jenkins agents",
          "Jenkins installation on Linux", "Jenkins setup using Docker", "Jenkins initial configuration",
          "Jenkins plugins", "Credentials management", "Global tools configuration",
          "Freestyle jobs", "Pipeline jobs", "Multibranch pipelines",
          "Declarative pipelines", "Scripted pipelines", "Jenkinsfile",
          "Pipeline stages", "Environment variables", "Parameters", "Shared libraries",
          "Agent labels", "Parallel execution", "Build triggers", "Webhook integration", "Poll SCM",
          "Build artifacts", "Artifact archiving", "Build retention", "Pipeline notifications",
          "Email and Slack integration", "Role-based access control", "Jenkins security",
          "Backup and restore", "Jenkins HA concepts", "Jenkins performance tuning", "Jenkins troubleshooting"
        ]},
        { code: "5.3", title: "Jenkins Pipeline Advanced", items: [
          "Declarative vs scripted pipeline", "Dynamic stages", "Conditional stages",
          "Retry and timeout", "Post-build actions", "Error handling",
          "Pipeline approval", "Manual deployment approval", "Pipeline as Code",
          "Shared library design", "Docker-based agents", "Kubernetes-based agents",
          "Credential binding", "Secret masking", "Build caching", "Pipeline parallelism",
          "Matrix builds", "Blue Ocean basics"
        ]},
        { code: "5.4", title: "GitHub Actions", items: [
          "Workflow architecture", "Workflow YAML", "Events and triggers", "Jobs and steps",
          "Runners", "GitHub-hosted runners", "Self-hosted runners", "Actions", "Marketplace actions",
          "Environment variables", "Secrets", "Repository variables", "Environments",
          "Deployment protection rules", "Matrix strategy", "Job dependencies", "Artifacts", "Caching",
          "Reusable workflows", "Composite actions", "Workflow permissions",
          "OIDC authentication with AWS", "GitHub Actions security", "Concurrency control", "Workflow optimization"
        ]},
        { code: "5.5", title: "GitLab CI/CD", items: [
          ".gitlab-ci.yml", "Stages and jobs", "GitLab runners",
          "Shell executor", "Docker executor", "Kubernetes executor",
          "Variables", "Protected variables", "Masked variables",
          "Pipeline artifacts", "Cache", "Environments", "Deployment approvals", "Manual jobs",
          "Parent-child pipelines", "Multi-project pipelines", "Pipeline rules",
          "Merge request pipelines", "Container registry", "GitLab CI security"
        ]},
        { code: "5.6", title: "AWS CI/CD Services", items: [
          "AWS CodeCommit concepts and migration considerations",
          "AWS CodeBuild", "Buildspec.yml", "AWS CodePipeline", "AWS CodeDeploy",
          "Deployment groups", "Application revisions", "AppSpec.yml",
          "In-place deployment", "Blue/green deployment", "Deployment rollback",
          "CodePipeline integrations", "CloudWatch deployment monitoring"
        ]},
        { code: "5.7", title: "Deployment Strategies", items: [
          "Recreate deployment", "Rolling deployment", "Blue-green deployment",
          "Canary deployment", "A/B deployment", "Shadow deployment",
          "Zero-downtime deployment", "Automated rollback",
          "Health-check-based deployment", "Database migration during deployment"
        ]},
        { code: "5.8", title: "CI/CD Security", items: [
          "Secrets management", "OIDC federation", "IAM role assumption", "Least privilege",
          "Dependency scanning", "Container image scanning", "Static code analysis",
          "Pipeline approval", "Artifact integrity", "Software supply chain security",
          "SBOM generation", "Signed artifacts"
        ]}
      ],
      projects: [
        "Build Node.js CI/CD using Jenkins",
        "Build React/Vite CI/CD using GitHub Actions",
        "Deploy Docker applications to EC2",
        "Deploy applications to EKS through GitHub Actions",
        "Implement blue-green deployment",
        "Configure automatic rollback",
        "Build a complete CI/CD pipeline with SonarQube and Trivy"
      ]
    },
    {
      id: "m6", num: "06", short: "Docker", track: "must", phase: "containers",
      priority: "must", priorityLabel: "Must be strong",
      title: "Docker & Containerization",
      note: "Images, networks, storage, Compose, and ECR",
      intro: "Ship small, non-root, scanned images. Know why a container exits, how it talks to another container, and how it lands in ECR.",
      sections: [
        { code: "6.1", title: "Docker Fundamentals", items: [
          "Containerization concepts", "Virtual machines vs containers", "Docker architecture",
          "Docker Engine", "Docker daemon", "Docker client", "Docker images", "Docker containers",
          "Docker Hub", "Container registries", "Docker installation", "Docker networking architecture"
        ]},
        { code: "6.2", title: "Docker Commands", items: [
          "docker pull", "docker push", "docker run", "docker ps", "docker images", "docker build",
          "docker exec", "docker logs", "docker stop", "docker start", "docker restart",
          "docker rm", "docker rmi", "docker inspect", "docker stats",
          "docker system df", "docker system prune", "docker volume", "docker network"
        ]},
        { code: "6.3", title: "Dockerfile", items: [
          "FROM", "RUN", "CMD", "ENTRYPOINT", "COPY", "ADD", "WORKDIR", "ENV", "ARG",
          "EXPOSE", "USER", "VOLUME", "HEALTHCHECK", "SHELL",
          "Multi-stage builds", "Build arguments", "Build context", "Docker build cache",
          "Image optimization", "Non-root containers", "Minimal base images", "Distroless images"
        ]},
        { code: "6.4", title: "Docker Networking", items: [
          "Bridge network", "Host network", "None network", "Overlay network", "Macvlan network",
          "Custom bridge", "Port mapping", "Container DNS", "Container-to-container communication",
          "Network isolation", "Docker network troubleshooting"
        ]},
        { code: "6.5", title: "Docker Storage", items: [
          "Docker volumes", "Bind mounts", "tmpfs mounts", "Volume drivers",
          "Persistent storage", "Data sharing", "Backup and restore", "Storage cleanup"
        ]},
        { code: "6.6", title: "Docker Compose", items: [
          "Compose YAML", "Multiple containers", "Services", "Networks", "Volumes",
          "Environment variables", ".env files", "Health checks", "Dependencies",
          "Profiles", "Scaling", "Restart policies", "Compose troubleshooting"
        ]},
        { code: "6.7", title: "Advanced Docker", items: [
          "Docker image layers", "Union filesystem", "OverlayFS",
          "Container resource limits", "CPU limits", "Memory limits", "Container capabilities",
          "Linux namespaces", "Cgroups", "Container security", "Image signing", "Image scanning",
          "Private registries", "Docker Registry", "ECR integration", "Docker daemon security",
          "Rootless Docker", "BuildKit", "Multi-platform builds", "Container debugging"
        ]},
        { code: "6.8", title: "AWS ECR", items: [
          "ECR repositories", "Private ECR", "Public ECR", "Image push and pull",
          "Repository policies", "Lifecycle policies", "Image scanning",
          "Cross-account image access", "ECR authentication", "ECR integration with ECS and EKS"
        ]}
      ],
      projects: [
        "Dockerize a MERN application",
        "Create multi-stage Dockerfiles",
        "Deploy multiple services using Docker Compose",
        "Push images to AWS ECR",
        "Implement container image scanning",
        "Optimize Docker images for production"
      ]
    },
    {
      id: "m7", num: "07", short: "Kubernetes & EKS", track: "must", phase: "containers",
      priority: "critical", priorityLabel: "Critical",
      title: "Kubernetes & Amazon EKS",
      note: "Critical for a 4-year DevOps engineer",
      intro: "Orchestrate workloads, expose them, store state, scale them, and operate EKS with IAM, GitOps, and a clear troubleshooting path.",
      sections: [
        { code: "7.1", title: "Kubernetes Fundamentals", items: [
          "Container orchestration", "Kubernetes architecture", "Control plane", "Worker nodes",
          "API Server", "Scheduler", "Controller Manager", "Cloud Controller Manager", "etcd",
          "Kubelet", "Kube-proxy", "Container Runtime Interface",
          "Kubernetes objects", "Declarative configuration", "Imperative commands"
        ]},
        { code: "7.2", title: "Kubernetes Core Objects", items: [
          "Pods", "ReplicaSets", "Deployments", "StatefulSets", "DaemonSets", "Jobs", "CronJobs",
          "Namespaces", "Labels", "Selectors", "Annotations", "ConfigMaps", "Secrets",
          "Resource requests", "Resource limits",
          "Liveness probes", "Readiness probes", "Startup probes",
          "Init containers", "Sidecar containers", "Static pods"
        ]},
        { code: "7.3", title: "Kubernetes Networking", items: [
          "ClusterIP", "NodePort", "LoadBalancer", "ExternalName", "Headless services",
          "Cluster DNS", "CoreDNS", "Ingress", "Ingress controllers",
          "Gateway API", "HTTPRoute", "Network policies", "CNI plugins",
          "Pod-to-pod communication", "Service-to-service communication", "Internal load balancing"
        ]},
        { code: "7.4", title: "Kubernetes Storage", items: [
          "Volumes", "Persistent Volumes (PV)", "Persistent Volume Claims (PVC)", "StorageClass",
          "Dynamic provisioning", "Static provisioning", "CSI drivers",
          "EBS CSI driver", "EFS CSI driver", "Stateful application storage",
          "Volume snapshots", "Storage troubleshooting"
        ]},
        { code: "7.5", title: "Kubernetes Scheduling", items: [
          "Node selectors", "Node affinity", "Pod affinity", "Pod anti-affinity",
          "Taints and tolerations", "Topology spread constraints", "Priority classes",
          "Pod disruption budgets", "Resource quotas", "Limit ranges",
          "Horizontal Pod Autoscaler", "Vertical Pod Autoscaler", "Cluster Autoscaler", "Karpenter"
        ]},
        { code: "7.6", title: "Kubernetes Security", items: [
          "RBAC", "Roles", "ClusterRoles", "RoleBindings", "ServiceAccounts",
          "Pod Security Standards", "Network Policies", "Secrets encryption", "Image pull secrets",
          "Security contexts", "Admission controllers", "Validating admission policies",
          "OPA Gatekeeper", "Kyverno", "Runtime security", "Least privilege", "Kubernetes audit logs"
        ]},
        { code: "7.7", title: "Helm", items: [
          "Helm architecture", "Charts", "Repositories", "Releases", "Values.yaml",
          "Templates", "Helpers", "Dependencies", "Chart versioning",
          "Helm upgrade", "Helm rollback", "Helm hooks", "Helm secrets",
          "Helm lint", "Helm package", "Helm chart publishing",
          "Environment-specific values", "Reusable Helm charts"
        ]},
        { code: "7.8", title: "Kubernetes Troubleshooting", items: [
          "CrashLoopBackOff", "ImagePullBackOff", "ErrImagePull", "Pending pods", "OOMKilled",
          "Evicted pods", "Container restart issues", "Failed scheduling",
          "DNS issues", "Service connectivity", "Ingress errors", "Persistent volume errors",
          "Node NotReady", "Memory pressure", "Disk pressure",
          "API Server issues", "etcd health", "Application logs", "Events analysis",
          "kubectl describe", "kubectl logs", "kubectl exec", "kubectl debug", "kubectl top"
        ]},
        { code: "7.9", title: "Amazon EKS", items: [
          "EKS architecture", "EKS control plane", "Managed node groups", "Self-managed node groups",
          "Fargate profiles", "EKS cluster creation", "EKS cluster upgrades",
          "EKS authentication", "Access entries", "EKS IAM integration", "IRSA", "EKS Pod Identity",
          "AWS Load Balancer Controller", "EBS CSI driver", "EFS CSI driver",
          "VPC CNI", "CoreDNS", "Kube-proxy", "EKS networking",
          "EKS logging", "EKS monitoring", "EKS autoscaling", "EKS security groups",
          "Private EKS clusters", "EKS cluster backup and recovery", "EKS cost optimization",
          "Multi-AZ node groups", "EKS add-ons", "EKS troubleshooting"
        ]},
        { code: "7.10", title: "GitOps", items: [
          "GitOps fundamentals", "Argo CD", "Argo CD architecture", "Applications", "AppProjects",
          "ApplicationSets", "Sync policies", "Auto-sync", "Self-healing", "Pruning", "Rollback",
          "Multi-environment deployment", "Argo CD with Helm", "Argo CD with Kustomize", "Flux CD basics"
        ]}
      ],
      projects: [
        "Create an EKS cluster",
        "Deploy 5 Node.js applications using separate namespaces",
        "Configure one ALB or Gateway with hostname-based routing",
        "Implement autoscaling with HPA and Karpenter",
        "Configure EBS persistent volumes",
        "Deploy applications using Helm",
        "Implement Argo CD GitOps",
        "Build a production-grade EKS architecture with monitoring and security"
      ]
    },
    {
      id: "m8", num: "08", short: "Infrastructure as Code", track: "must", phase: "platform",
      priority: "high", priorityLabel: "High priority",
      title: "Infrastructure as Code (IaC)",
      note: "Terraform, CloudFormation, CDK, and Ansible",
      intro: "Provision repeatable environments, lock state, detect drift, and review infrastructure changes the same way you review application code.",
      sections: [
        { code: "8.1", title: "IaC Fundamentals", items: [
          "What is Infrastructure as Code?", "Declarative vs imperative IaC", "IaC architecture",
          "Infrastructure provisioning", "Configuration management", "Idempotency",
          "Immutable infrastructure", "Mutable infrastructure", "State management", "Drift detection",
          "Reusable modules", "Environment separation"
        ]},
        { code: "8.2", title: "Terraform", items: [
          "Terraform architecture", "Terraform installation", "Providers", "Resources", "Data sources",
          "Variables", "Outputs", "Locals", "Expressions", "Functions", "Meta-arguments",
          "Count", "For_each", "Dynamic blocks", "Conditional expressions",
          "Dependencies", "Implicit and explicit dependencies", "Terraform lifecycle",
          "Provisioners and their limitations", "Modules", "Module versioning", "Module registries",
          "Terraform workspaces", "State files", "Local state", "Remote state",
          "S3 backend", "DynamoDB state locking concepts and migration to current S3 lockfile support",
          "State locking", "State encryption", "State backup", "State migration",
          "Import existing infrastructure", "terraform import", "Import blocks", "terraform state",
          "terraform plan", "terraform apply", "terraform destroy",
          "terraform refresh and refresh-only planning",
          "terraform validate", "terraform fmt", "terraform output", "terraform graph", "terraform console"
        ]},
        { code: "8.3", title: "Advanced Terraform", items: [
          "Terraform module design", "Reusable AWS modules", "Multi-account provisioning",
          "Multi-region infrastructure", "Environment-specific configurations", "Remote state sharing",
          "State drift", "State recovery", "Dependency management",
          "Terraform testing", "Terratest basics", "Check blocks", "Preconditions and postconditions",
          "Terraform Cloud", "HCP Terraform", "Policy as Code", "Sentinel basics",
          "Open Policy Agent integration", "CI/CD for Terraform", "Terraform security scanning",
          "Cost estimation", "Terraform performance optimization"
        ]},
        { code: "8.4", title: "AWS CloudFormation", items: [
          "CloudFormation architecture", "Templates", "Parameters", "Resources", "Outputs",
          "Mappings", "Conditions", "Intrinsic functions", "Nested stacks", "StackSets",
          "Change sets", "Drift detection", "Rollback", "Deletion policies", "Update replacement policies",
          "Dynamic references", "CloudFormation Registry", "Custom resources", "CloudFormation with CI/CD"
        ]},
        { code: "8.5", title: "AWS CDK", items: [
          "CDK fundamentals", "Constructs", "Stacks", "Apps", "Bootstrap",
          "CDK synthesis", "CDK deployment", "Context variables", "Environment configuration",
          "Reusable constructs", "CDK Pipelines"
        ]},
        { code: "8.6", title: "Configuration Management", items: [
          "Ansible architecture", "Inventory", "Playbooks", "Tasks", "Handlers", "Variables", "Facts",
          "Templates", "Roles", "Ansible Vault", "Tags", "Conditionals", "Loops",
          "Dynamic inventory", "AWS EC2 integration", "Ansible with Terraform",
          "Ansible with Jenkins", "Server configuration automation"
        ]}
      ],
      projects: [
        "Create VPC, subnets, NAT and routing using Terraform",
        "Provision EC2, ALB and Auto Scaling",
        "Create reusable Terraform modules",
        "Configure remote state on S3",
        "Build a complete multi-environment Terraform pipeline",
        "Provision AWS infrastructure using CloudFormation",
        "Configure servers through Ansible"
      ]
    },
    {
      id: "m9", num: "09", short: "Security", track: "must", phase: "protect",
      priority: "production", priorityLabel: "Production critical",
      title: "AWS Security & DevSecOps",
      note: "Identity, encryption, detection, and security gates",
      intro: "Security is part of the delivery path. Least privilege, encryption, detection, and automated gates belong in the same design as the pipeline.",
      sections: [
        { code: "9.1", title: "AWS Security", items: [
          "AWS Shared Responsibility Model", "IAM least privilege", "IAM role-based access",
          "Cross-account access", "MFA enforcement", "Root account security", "Access key rotation",
          "KMS encryption", "Secrets Manager", "Systems Manager Parameter Store", "ACM certificates",
          "Security Groups", "NACLs", "WAF", "Shield", "GuardDuty", "Security Hub",
          "Inspector", "Macie", "Detective", "Config", "CloudTrail",
          "AWS Audit Manager", "AWS Organizations security policies"
        ]},
        { code: "9.2", title: "AWS KMS", items: [
          "KMS architecture", "Customer-managed keys", "AWS-managed keys", "Key policies",
          "IAM policies for KMS", "Grants", "Encrypt and decrypt operations", "Envelope encryption",
          "Data keys", "Key rotation", "Key deletion", "Multi-Region keys", "Cross-account KMS access",
          "KMS integration with S3, EBS, RDS and Secrets Manager", "KMS troubleshooting",
          "Encryption at rest", "Encryption in transit"
        ]},
        { code: "9.3", title: "DevSecOps", items: [
          "DevSecOps fundamentals", "Shift-left security", "SAST", "DAST", "SCA",
          "Secret scanning", "Dependency scanning", "Container scanning", "Infrastructure scanning",
          "IaC security", "SBOM", "Vulnerability management", "Image signing",
          "Supply chain security", "Security gates in CI/CD", "Automated compliance checks"
        ]},
        { code: "9.4", title: "Security Tools", items: [
          "SonarQube", "Trivy", "Checkov", "tfsec", "Snyk", "OWASP ZAP", "Gitleaks",
          "Grype", "Falco", "kube-bench", "kube-hunter", "Dependency-Check", "OWASP Dependency-Track"
        ]},
        { code: "9.5", title: "Security Best Practices", items: [
          "Never hardcode credentials", "Rotate secrets", "Use IAM roles instead of access keys",
          "Use private subnets for application servers", "Restrict SSH access", "Use SSM Session Manager",
          "Enforce TLS", "Scan images before deployment", "Enable CloudTrail", "Enable GuardDuty",
          "Encrypt storage", "Use least privilege", "Implement centralized security logging"
        ]}
      ],
      projects: [
        "Build secure AWS infrastructure using IAM and KMS",
        "Integrate SonarQube and Trivy into Jenkins",
        "Implement secret scanning in GitHub Actions",
        "Configure AWS Security Hub and GuardDuty",
        "Build a DevSecOps pipeline with automated security gates"
      ]
    },
    {
      id: "m10", num: "10", short: "Observability", track: "must", phase: "protect",
      priority: "high", priorityLabel: "High priority",
      title: "Monitoring, Logging & Observability",
      note: "Metrics, logs, traces, and alerts you can trust",
      intro: "Define what healthy looks like, then collect the metrics, logs, and traces that prove it. Alert on symptoms customers feel.",
      sections: [
        { code: "10.1", title: "Monitoring Fundamentals", items: [
          "Monitoring vs observability", "Metrics", "Logs", "Traces", "Events",
          "Golden signals", "RED method", "USE method",
          "SLIs", "SLOs", "SLAs", "Error budgets",
          "Alerting strategies", "Incident response", "Root cause analysis"
        ]},
        { code: "10.2", title: "AWS CloudWatch", items: [
          "CloudWatch metrics", "Custom metrics", "CloudWatch Logs", "Log groups", "Log streams",
          "Log retention", "Metric filters", "CloudWatch alarms", "Composite alarms", "Dashboards",
          "CloudWatch Agent", "Container Insights", "Application Insights", "CloudWatch Synthetics",
          "CloudWatch Logs Insights", "EventBridge integration", "SNS alert notifications",
          "CloudWatch troubleshooting"
        ]},
        { code: "10.3", title: "Prometheus", items: [
          "Prometheus architecture", "Prometheus server", "Exporters", "Node Exporter", "Blackbox Exporter",
          "Application metrics", "PromQL", "Scrape configurations", "Service discovery",
          "Recording rules", "Alerting rules", "Alertmanager", "Prometheus federation",
          "Prometheus storage", "Retention", "High availability", "Prometheus troubleshooting"
        ]},
        { code: "10.4", title: "Grafana", items: [
          "Grafana architecture", "Data sources", "Dashboards", "Panels", "Variables", "Templates",
          "Alerts", "Notification policies", "Dashboard provisioning",
          "Prometheus integration", "CloudWatch integration", "Loki integration", "Grafana access control"
        ]},
        { code: "10.5", title: "Logging", items: [
          "Centralized logging", "Application logging", "System logging", "Nginx logs",
          "Docker logs", "Kubernetes logs", "CloudWatch Logs", "Fluent Bit", "Fluentd",
          "OpenSearch", "Elasticsearch", "Logstash", "Kibana", "Loki",
          "Log aggregation", "Log correlation", "Structured JSON logging", "Log retention and archival"
        ]},
        { code: "10.6", title: "Distributed Tracing", items: [
          "OpenTelemetry", "Trace context propagation", "Distributed tracing", "Spans and traces",
          "Jaeger", "AWS X-Ray", "Trace sampling", "Service maps", "Application performance monitoring"
        ]}
      ],
      projects: [
        "Build a Linux monitoring dashboard using Prometheus and Grafana",
        "Monitor EKS clusters",
        "Configure CloudWatch alerts for EC2 and RDS",
        "Centralize Docker and Kubernetes logs",
        "Implement distributed tracing using OpenTelemetry",
        "Create production incident alerting"
      ]
    },
    {
      id: "m11", num: "11", short: "Databases", track: "operate", phase: "data",
      priority: "core", priorityLabel: "Core",
      title: "AWS Database & Storage Management",
      note: "RDS, Aurora, DynamoDB, and cache",
      intro: "Run data stores with backups, failover, encryption, and a monitoring story. Know when a relational database, Aurora, DynamoDB, or Redis is the right choice.",
      sections: [
        { code: "11.1", title: "Amazon RDS", items: [
          "RDS architecture", "MySQL", "PostgreSQL", "MariaDB", "Oracle", "SQL Server",
          "DB subnet groups", "Multi-AZ deployments", "Read replicas",
          "Automated backups", "Manual snapshots", "Point-in-time recovery",
          "Storage autoscaling", "Encryption", "Parameter groups", "Option groups",
          "Maintenance windows", "RDS Proxy", "Performance Insights",
          "Database monitoring", "RDS failover", "RDS troubleshooting"
        ]},
        { code: "11.2", title: "Amazon Aurora", items: [
          "Aurora architecture", "Aurora MySQL", "Aurora PostgreSQL", "Aurora Serverless",
          "Aurora replicas", "Global Database", "Failover", "Backups",
          "Performance optimization", "Cluster endpoints", "Database scaling"
        ]},
        { code: "11.3", title: "DynamoDB", items: [
          "Tables", "Items", "Attributes", "Partition keys", "Sort keys",
          "Secondary indexes", "GSI", "LSI", "Read capacity", "Write capacity",
          "On-demand mode", "Provisioned mode", "Auto Scaling", "DynamoDB Streams", "TTL",
          "Point-in-time recovery", "Global Tables", "DAX", "Backup and restore"
        ]},
        { code: "11.4", title: "ElastiCache", items: [
          "Redis", "Memcached", "Replication groups", "Cluster mode", "Multi-AZ",
          "Automatic failover", "Backups", "Encryption", "Authentication",
          "Caching strategies", "Cache invalidation", "Performance tuning"
        ]},
        { code: "11.5", title: "Database Operations", items: [
          "Database backup", "Database restore", "Database migration", "Schema migration",
          "Database replication", "Connection pooling", "Slow query analysis",
          "Database performance monitoring", "Database high availability", "Disaster recovery",
          "AWS Database Migration Service (DMS)", "AWS Schema Conversion Tool (SCT)"
        ]}
      ],
      projects: [
        "Deploy private RDS with an EC2 backend",
        "Configure RDS Multi-AZ",
        "Implement automated database backups",
        "Migrate MySQL to RDS",
        "Configure Redis caching",
        "Implement database monitoring and alerting"
      ]
    },
    {
      id: "m12", num: "12", short: "Serverless", track: "operate", phase: "data",
      priority: "core", priorityLabel: "Core",
      title: "AWS Serverless & Event-Driven Architecture",
      note: "Lambda, API Gateway, queues, and workflows",
      intro: "Build small event-driven systems that retry safely, isolate poison messages, and stay observable when a step fails.",
      sections: [
        { code: "12.1", title: "AWS Lambda", items: [
          "Lambda architecture", "Runtime selection", "Handler functions", "Execution role",
          "Environment variables", "Layers", "Versions", "Aliases",
          "Concurrency", "Reserved concurrency", "Provisioned concurrency",
          "Cold starts", "Timeout", "Memory allocation", "Ephemeral storage",
          "VPC integration", "Lambda monitoring", "Lambda logging",
          "Lambda deployment packages", "Container image deployment", "Lambda troubleshooting"
        ]},
        { code: "12.2", title: "API Gateway", items: [
          "REST APIs", "HTTP APIs", "WebSocket APIs", "Stages", "Resources", "Methods",
          "Integrations", "Lambda integration", "Authorization", "API keys", "Usage plans",
          "Throttling", "Caching", "CORS", "Custom domains", "Logging", "API Gateway monitoring"
        ]},
        { code: "12.3", title: "Event-Driven Architecture", items: [
          "SNS", "SQS", "EventBridge", "Step Functions", "Dead-letter queues",
          "Message retries", "Visibility timeout", "Message retention",
          "FIFO queues", "Standard queues", "Fan-out architecture", "Event filtering", "Event routing",
          "Event-driven microservices", "Idempotency", "Duplicate message handling", "Event replay concepts"
        ]}
      ],
      projects: [
        "Create a Lambda-based application",
        "Configure API Gateway with Lambda",
        "Build an SNS-SQS event-driven architecture",
        "Build a serverless image processing workflow",
        "Implement Step Functions for multi-step workflows"
      ]
    },
    {
      id: "m13", num: "13", short: "HA & DR", track: "operate", phase: "reliability",
      priority: "core", priorityLabel: "Core",
      title: "AWS High Availability, Backup & Disaster Recovery",
      note: "RTO, RPO, and a recovery you have tested",
      intro: "Design for failure across zones and regions, then prove the recovery procedure with a test instead of a document alone.",
      sections: [
        { code: "13.1", title: "High Availability", items: [
          "High availability concepts", "Fault tolerance", "Redundancy",
          "Multi-AZ architecture", "Multi-region architecture",
          "Auto Scaling", "Load balancing", "Health checks", "Failover architecture",
          "Stateless application design", "Database replication", "Distributed architecture"
        ]},
        { code: "13.2", title: "Disaster Recovery", items: [
          "Backup and restore", "Pilot light", "Warm standby", "Multi-site active-active",
          "RTO", "RPO", "Recovery procedures", "Disaster recovery testing",
          "Cross-region backups", "Cross-region replication", "Infrastructure recreation",
          "Database recovery", "Failover testing"
        ]},
        { code: "13.3", title: "AWS Backup", items: [
          "Backup plans", "Backup vaults", "Backup policies", "Lifecycle rules",
          "Cross-account backup", "Cross-region backup", "Backup retention",
          "Restore testing", "AWS Backup Audit Manager"
        ]},
        { code: "13.4", title: "Production Reliability", items: [
          "Incident management", "Problem management", "Change management",
          "Postmortems", "Root cause analysis", "Capacity planning", "Availability monitoring",
          "Error budgets", "Chaos engineering", "Failure simulation", "Rollback planning", "Business continuity"
        ]}
      ],
      projects: [
        "Design a multi-AZ production application",
        "Configure cross-region S3 replication",
        "Implement RDS backup and recovery",
        "Create an AWS disaster recovery plan",
        "Test failover and recovery procedures"
      ]
    },
    {
      id: "m14", num: "14", short: "FinOps", track: "operate", phase: "reliability",
      priority: "core", priorityLabel: "Core",
      title: "AWS Cost Optimization & FinOps",
      note: "See the bill before it surprises you",
      intro: "Attribute spend, remove idle resources, and choose purchase options that match how the workload actually runs.",
      sections: [
        { code: "14.1", title: "Cost Management", items: [
          "AWS pricing models", "On-Demand pricing", "Reserved Instances", "Savings Plans", "Spot pricing",
          "Cost allocation tags", "AWS Cost Explorer", "AWS Budgets", "Cost and Usage Reports",
          "Cost Anomaly Detection", "Billing alarms", "Consolidated billing", "AWS Organizations billing"
        ]},
        { code: "14.2", title: "Compute Cost Optimization", items: [
          "EC2 rightsizing", "Instance family selection", "Spot instances", "Savings Plans",
          "Auto Scaling", "Scheduled scaling", "Idle instance identification",
          "Compute Optimizer", "Graviton instances", "Serverless cost optimization"
        ]},
        { code: "14.3", title: "Storage Cost Optimization", items: [
          "S3 lifecycle policies", "Intelligent-Tiering", "Glacier archival",
          "EBS volume optimization", "Snapshot cleanup", "Unattached EBS volumes",
          "EFS lifecycle management", "Log retention", "Backup retention"
        ]},
        { code: "14.4", title: "Network Cost Optimization", items: [
          "NAT Gateway costs", "Data transfer costs", "Cross-AZ traffic", "Cross-region traffic",
          "CloudFront caching", "VPC endpoints", "Internet egress", "Load balancer costs"
        ]},
        { code: "14.5", title: "Production FinOps", items: [
          "Cost monitoring dashboards", "Budget forecasting", "Cost allocation", "Tagging strategy",
          "Idle resource cleanup", "Monthly cost reports", "Workload cost analysis",
          "Cost optimization recommendations", "Cost governance"
        ]}
      ],
      projects: [
        "Reduce EC2 costs through rightsizing",
        "Implement automated non-production shutdown",
        "Optimize S3 storage costs",
        "Build an AWS cost monitoring dashboard",
        "Analyze NAT Gateway and data transfer expenses"
      ]
    },
    {
      id: "m15", num: "15", short: "Advanced networking", track: "senior", phase: "architecture",
      priority: "advanced", priorityLabel: "Advanced",
      title: "AWS Networking – Advanced Production Architecture",
      note: "Deeper than a single VPC",
      intro: "This module goes deeper than basic VPC configuration. Design hub-and-spoke networks, private connectivity, and edge delivery for production traffic.",
      sections: [
        { code: "15.1", title: "Advanced VPC Architecture", items: [
          "Multi-AZ VPC design", "Multi-account VPC architecture", "Shared VPC concepts",
          "Hub-and-spoke networking", "Transit Gateway architecture", "VPC peering limitations",
          "PrivateLink architecture", "Centralized NAT Gateway", "Centralized egress architecture",
          "VPC endpoint policies", "Route propagation", "Static and dynamic routing", "BGP fundamentals",
          "Site-to-Site VPN", "AWS Direct Connect", "Hybrid cloud networking",
          "Cross-region VPC connectivity", "VPC Flow Logs analysis"
        ]},
        { code: "15.2", title: "AWS Load Balancer Advanced", items: [
          "ALB vs NLB architecture", "Internal vs internet-facing load balancers", "ALB authentication",
          "Weighted target groups", "Target group stickiness", "Slow start", "Deregistration delay",
          "Health-check tuning", "NLB static IP", "TLS listener policies", "Cross-zone load balancing",
          "Load balancer access logs", "WAF integration", "CloudFront integration",
          "Troubleshooting 502, 503 and 504 errors"
        ]},
        { code: "15.3", title: "CDN & Edge Networking", items: [
          "CloudFront distributions", "Origins and origin groups", "Origin Access Control",
          "Cache behaviors", "Cache policies", "Origin request policies", "Cache invalidation",
          "Signed URLs", "Signed cookies", "Custom error pages", "CloudFront Functions", "Lambda@Edge",
          "AWS Global Accelerator", "Shield Advanced integration", "WAF integration"
        ]}
      ],
      projects: [
        "Design a hub-and-spoke AWS network",
        "Build private connectivity between VPCs",
        "Configure CloudFront with private S3 origin",
        "Deploy an application behind ALB, CloudFront and WAF",
        "Troubleshoot production load balancer errors"
      ]
    },
    {
      id: "m16", num: "16", short: "Microservices", track: "operate", phase: "architecture",
      priority: "core", priorityLabel: "Core",
      title: "Microservices & Application Deployment Architecture",
      note: "ECS, EKS, and how services talk",
      intro: "Break a system into services with clear communication, discovery, health checks, and a deployment path on both ECS and EKS.",
      sections: [
        { code: "16.1", title: "Microservices Fundamentals", items: [
          "Monolithic architecture", "Microservices architecture", "Service-oriented architecture",
          "Service decomposition", "API communication", "Synchronous communication", "Asynchronous communication",
          "Service discovery", "API versioning", "Distributed configuration",
          "Centralized logging", "Distributed tracing",
          "Circuit breaker pattern", "Retry pattern", "Timeout pattern", "Bulkhead pattern",
          "Rate limiting", "Idempotency", "Event-driven microservices"
        ]},
        { code: "16.2", title: "AWS Microservices Services", items: [
          "ECS", "EKS", "Fargate", "ECR", "API Gateway", "Lambda", "Cloud Map",
          "App Mesh concepts", "EventBridge", "SQS", "SNS", "Step Functions",
          "Service Connect", "CloudWatch"
        ]},
        { code: "16.3", title: "ECS – Elastic Container Service", items: [
          "ECS architecture", "ECS clusters", "Task definitions", "Tasks", "Services",
          "EC2 launch type", "Fargate launch type", "Capacity providers", "ECS networking",
          "Service discovery", "Application Load Balancer integration", "Auto Scaling", "ECS Exec",
          "ECS deployment strategies", "Rolling deployments", "Blue-green deployments",
          "ECS secrets", "CloudWatch integration", "ECS troubleshooting"
        ]},
        { code: "16.4", title: "Production Deployment Architecture", items: [
          "Frontend deployment", "Backend deployment", "Database connectivity", "Reverse proxy",
          "API routing", "SSL management", "Environment separation", "Secrets management",
          "Health checks", "Rolling releases", "Zero-downtime deployment", "Application rollback",
          "Multi-service deployment", "Container registry management"
        ]}
      ],
      projects: [
        "Deploy a MERN application on ECS Fargate",
        "Deploy multiple microservices using ECS",
        "Configure service discovery",
        "Implement ALB-based service routing",
        "Deploy the same architecture on EKS and compare both"
      ]
    },
    {
      id: "m17", num: "17", short: "Python", track: "operate", phase: "automation",
      priority: "core", priorityLabel: "Core",
      title: "Python for DevOps Automation",
      note: "Boto3 and the scripts that replace toil",
      intro: "Use Python when Bash is the wrong tool: AWS APIs, inventories, reports, and repeatable operational checks.",
      sections: [
        { code: "17.1", title: "Python Fundamentals", items: [
          "Variables", "Data types", "Strings", "Lists", "Tuples", "Dictionaries", "Sets",
          "Conditional statements", "Loops", "Functions", "Lambda functions",
          "Classes and objects", "Exception handling", "File handling",
          "JSON", "YAML", "Regular expressions", "Modules and packages",
          "Virtual environments", "Python logging"
        ]},
        { code: "17.2", title: "Python for DevOps", items: [
          "Subprocess module", "OS module", "Sys module", "Pathlib", "Shutil",
          "Requests", "Boto3", "Paramiko", "PyYAML", "JSON processing",
          "REST API integration", "SSH automation", "Linux command automation",
          "AWS resource automation", "CloudWatch metric retrieval", "S3 file automation",
          "EC2 start/stop automation", "IAM user and role auditing", "Log analysis", "Report generation"
        ]},
        { code: "17.3", title: "Boto3 – AWS SDK", items: [
          "AWS session management", "Credential management",
          "EC2 automation", "S3 automation", "IAM automation", "RDS automation",
          "Lambda automation", "CloudWatch automation", "SNS notifications", "SQS integration",
          "Resource vs client interfaces", "Pagination", "Waiters",
          "Error handling", "Retry configuration", "AWS API throttling"
        ]},
        { code: "17.4", title: "Advanced Automation", items: [
          "AWS Lambda automation", "Event-driven automation", "Scheduled jobs",
          "AWS Systems Manager Automation", "Systems Manager Run Command",
          "Automated backup scripts", "Automated cleanup scripts", "Automated health checks",
          "AWS inventory reporting", "Slack/Teams notifications", "Infrastructure reporting"
        ]}
      ],
      projects: [
        "Automate EC2 start and stop",
        "Create AWS resource inventory using Boto3",
        "Generate daily AWS cost reports",
        "Automate S3 backup and cleanup",
        "Build a Python-based infrastructure health-check system"
      ]
    },
    {
      id: "m18", num: "18", short: "Systems Manager", track: "operate", phase: "automation",
      priority: "core", priorityLabel: "Core",
      title: "AWS Systems Manager & Infrastructure Operations",
      note: "Operate fleets without opening SSH",
      intro: "Patch, run commands, and reach private instances through Systems Manager. Treat fleet operations as a managed system.",
      sections: [
        { code: "18.1", title: "Systems Manager", items: [
          "Systems Manager architecture", "SSM Agent", "Managed nodes", "Fleet Manager",
          "Session Manager", "Run Command", "Automation", "State Manager", "Patch Manager",
          "Parameter Store", "Maintenance Windows", "Inventory", "Distributor",
          "Compliance reporting", "Change Manager concepts", "SSM document creation"
        ]},
        { code: "18.2", title: "Server Operations", items: [
          "EC2 fleet management", "Remote command execution", "Patch management", "OS updates",
          "Server configuration", "Configuration drift", "Agent management",
          "Automated recovery", "Secure remote access", "Centralized operational management"
        ]},
        { code: "18.3", title: "Production Troubleshooting", items: [
          "EC2 status check failures", "Instance boot failures", "Failed system updates",
          "SSM connectivity problems", "Agent failures", "Application service failures",
          "Disk expansion", "EBS recovery", "Instance recovery",
          "System log analysis", "Automated remediation"
        ]}
      ],
      projects: [
        "Manage EC2 servers without SSH using Session Manager",
        "Execute commands across multiple EC2 instances",
        "Implement automated patch management",
        "Create operational automation documents",
        "Generate server compliance reports"
      ]
    },
    {
      id: "m19", num: "19", short: "Architecture", track: "senior", phase: "senior",
      priority: "senior", priorityLabel: "Senior-level",
      title: "Architecture Design & AWS Well-Architected Framework",
      note: "Senior-level preparation",
      intro: "Turn requirements into a design you can defend: network, security, deployment, monitoring, backup, cost, and failure modes.",
      sections: [
        { code: "19.1", title: "AWS Well-Architected Framework", items: [
          "Operational Excellence", "Security", "Reliability", "Performance Efficiency",
          "Cost Optimization", "Sustainability", "Well-Architected Reviews",
          "Risk identification", "Architecture improvement plans"
        ]},
        { code: "19.2", title: "Architecture Design Patterns", items: [
          "Three-tier architecture", "Multi-tier architecture", "Microservices architecture",
          "Serverless architecture", "Event-driven architecture",
          "Highly available architecture", "Fault-tolerant architecture", "Multi-region architecture",
          "Active-active architecture", "Active-passive architecture", "Hybrid cloud architecture",
          "Container-based architecture", "Immutable infrastructure", "Stateless application architecture"
        ]},
        { code: "19.3", title: "AWS Landing Zone", items: [
          "AWS Organizations", "Organizational Units", "Multi-account strategy",
          "Security account", "Logging account", "Shared services account",
          "Production account", "Development account",
          "Centralized CloudTrail", "Centralized Config", "Centralized security",
          "SCP", "IAM Identity Center", "Control Tower", "Account vending concepts"
        ]},
        { code: "19.4", title: "Production Architecture Design", items: [
          "Architecture requirements", "Infrastructure sizing", "Network design", "Security design",
          "Deployment architecture", "Monitoring architecture", "Backup architecture",
          "Disaster recovery design", "Cost estimation", "Capacity planning",
          "High availability", "Scalability", "Performance optimization",
          "Failure analysis", "Architecture documentation"
        ]}
      ],
      projects: [
        "Design a production three-tier AWS architecture",
        "Design a multi-account AWS environment",
        "Design a multi-region disaster recovery architecture",
        "Design a secure microservices platform",
        "Prepare architecture diagrams and cost estimates"
      ]
    },
    {
      id: "m20", num: "20", short: "Platform engineering", track: "senior", phase: "senior",
      priority: "platform", priorityLabel: "Senior track",
      title: "Platform Engineering & DevOps Advanced Concepts",
      note: "From operations toward an internal developer platform",
      intro: "These topics help you move from traditional DevOps operations toward senior DevOps and platform engineering roles.",
      sections: [
        { code: "20.1", title: "Platform Engineering", items: [
          "Platform engineering fundamentals", "Internal Developer Platform (IDP)",
          "Developer self-service", "Golden paths", "Infrastructure provisioning portals",
          "Service catalogs", "Application templates", "Environment provisioning",
          "Developer experience", "Platform automation", "Multi-tenancy", "Platform governance"
        ]},
        { code: "20.2", title: "Developer Platforms & Tools", items: [
          "Backstage", "Argo CD", "Crossplane", "Terraform", "Helm", "Kubernetes", "Docker",
          "GitHub Actions", "Jenkins", "Harbor", "External Secrets Operator",
          "cert-manager", "External DNS"
        ]},
        { code: "20.3", title: "Advanced DevOps Practices", items: [
          "GitOps", "DevSecOps", "ChatOps", "Infrastructure automation",
          "Policy as Code", "Testing as Code", "Monitoring as Code", "Security as Code",
          "FinOps", "SRE", "Chaos Engineering", "Release Engineering",
          "Progressive delivery", "Feature flags", "Automated remediation"
        ]},
        { code: "20.4", title: "Internal Deployment Platform", items: [
          "GitHub repository integration", "GitHub webhook", "Automatic build detection",
          "React/Vite deployment", "Next.js deployment", "Node.js deployment",
          "Docker-based builds", "Build logs", "Deployment logs",
          "Environment variables", "Secret management", "Custom domains", "SSL automation",
          "Deployment history", "Rollback", "Resource monitoring", "Multi-user RBAC",
          "Kubernetes deployment", "AWS infrastructure integration"
        ]}
      ],
      projects: [
        "Build a self-service deployment platform similar to Vercel, Coolify, or EasyPanel"
      ]
    },
    {
      id: "m21", num: "21", short: "SRE", track: "senior", phase: "senior",
      priority: "sre", priorityLabel: "SRE",
      title: "SRE – Site Reliability Engineering",
      note: "Error budgets, incidents, and tested reliability",
      intro: "Own reliability with explicit objectives, a calm incident process, and engineering work that removes toil.",
      sections: [
        { code: "21.1", title: "SRE Fundamentals", items: [
          "What is SRE?", "DevOps vs SRE", "Service reliability", "Availability",
          "Reliability engineering", "Error budgets", "Toil reduction",
          "Operational excellence", "Production ownership"
        ]},
        { code: "21.2", title: "SLI, SLO & SLA", items: [
          "Service Level Indicators", "Service Level Objectives", "Service Level Agreements",
          "Availability calculation", "Latency measurement", "Error rate", "Throughput", "Saturation",
          "Error budget policies", "SLO monitoring"
        ]},
        { code: "21.3", title: "Incident Management", items: [
          "Incident severity levels", "Incident classification", "Incident response",
          "On-call rotations", "Escalation policies", "Incident communication",
          "Root cause analysis", "Five Whys", "Blameless postmortems",
          "Corrective action plans", "Runbooks", "Playbooks"
        ]},
        { code: "21.4", title: "Reliability Engineering", items: [
          "Chaos engineering", "Failure injection", "Load testing", "Stress testing",
          "Capacity planning", "Resilience testing", "Graceful degradation", "Fault isolation",
          "Circuit breakers", "Automated recovery", "Reliability dashboards"
        ]},
        { code: "21.5", title: "Performance Testing", items: [
          "Load testing", "Stress testing", "Spike testing", "Endurance testing",
          "JMeter", "k6", "Locust", "Application profiling",
          "Database performance testing", "API latency analysis"
        ]}
      ],
      projects: [
        "Define SLOs for a production Node.js application",
        "Create an incident management runbook",
        "Perform load testing using k6",
        "Simulate application failures and test recovery",
        "Build an SRE dashboard"
      ]
    },
    {
      id: "m22", num: "22", short: "Tooling", track: "practice", phase: "practice",
      priority: "reference", priorityLabel: "Reference",
      title: "Important DevOps Tools & Technologies",
      note: "Know where and why each tool is used",
      intro: "Learn these tools in addition to AWS. You do not need expert-level knowledge of every tool, but you should understand where and why each is used.",
      layout: "tools",
      sections: [
        { code: "22.1", title: "Version Control", items: ["Git", "GitHub", "GitLab", "Bitbucket"] },
        { code: "22.2", title: "CI/CD", items: ["Jenkins", "GitHub Actions", "GitLab CI"] },
        { code: "22.3", title: "Cloud", items: ["AWS", "GCP", "Azure"] },
        { code: "22.4", title: "Containers", items: ["Docker", "Podman"] },
        { code: "22.5", title: "Orchestration", items: ["Kubernetes", "EKS", "ECS"] },
        { code: "22.6", title: "IaC", items: ["Terraform", "CloudFormation", "CDK"] },
        { code: "22.7", title: "Configuration", items: ["Ansible"] },
        { code: "22.8", title: "Monitoring", items: ["Prometheus", "Grafana", "CloudWatch"] },
        { code: "22.9", title: "Logging", items: ["ELK", "OpenSearch", "Loki", "Fluent Bit"] },
        { code: "22.10", title: "Security", items: ["SonarQube", "Trivy", "Checkov", "Snyk"] },
        { code: "22.11", title: "GitOps", items: ["Argo CD", "Flux"] },
        { code: "22.12", title: "Service Mesh", items: ["Istio", "Linkerd"] },
        { code: "22.13", title: "Secrets", items: ["AWS Secrets Manager", "Vault", "External Secrets"] },
        { code: "22.14", title: "Testing", items: ["JMeter", "k6", "SonarQube"] },
        { code: "22.15", title: "Automation", items: ["Bash", "Python", "Boto3"] },
        { code: "22.16", title: "Web Server", items: ["Nginx", "Apache"] },
        { code: "22.17", title: "Process Management", items: ["PM2", "systemd"] },
        { code: "22.18", title: "Artifact Registry", items: ["AWS ECR", "Nexus", "Artifactory"] },
        { code: "22.19", title: "Collaboration", items: ["Jira", "Slack", "Microsoft Teams"] }
      ],
      projects: []
    },
    {
      id: "m23", num: "23", short: "Scenarios", track: "practice", phase: "practice",
      priority: "interview", priorityLabel: "Interview",
      title: "Real-World Production Scenarios",
      note: "Explain how you solve the problem",
      intro: "At four years of experience, interviewers expect you to explain how you solve production problems, not just define AWS services. Prepare these scenarios topic-wise.",
      layout: "scenarios",
      sections: [
        { code: "23.1", title: "Linux & Server Scenarios", items: [
          "Production server CPU suddenly reaches 100%. How will you troubleshoot?",
          "Server memory is full. How will you identify the process?",
          "Disk utilization reaches 100%. How will you resolve it?",
          "SSH connection suddenly stops working.",
          "Application is running but the website is not accessible.",
          "Nginx returns 502 Bad Gateway.",
          "Application process automatically stops.",
          "Server reboots unexpectedly.",
          "How do you troubleshoot a zombie process?",
          "How do you investigate OOMKilled processes?"
        ]},
        { code: "23.2", title: "AWS Scenarios", items: [
          "EC2 instance is running but cannot connect through SSH.",
          "EC2 instance is unreachable from the internet.",
          "Private EC2 instance needs internet access.",
          "How do you securely connect to private EC2 instances?",
          "ALB returns 502, 503 or 504 errors.",
          "Auto Scaling is not launching new instances.",
          "S3 bucket is accidentally exposed publicly.",
          "IAM role is unable to access S3.",
          "KMS encryption works but decryption is denied.",
          "RDS connections are timing out.",
          "Route 53 DNS is not resolving.",
          "CloudFront is serving old content.",
          "How do you migrate an EC2 instance to another region?",
          "How do you recover deleted S3 objects?",
          "How do you reduce an unexpectedly high AWS bill?"
        ]},
        { code: "23.3", title: "CI/CD Scenarios", items: [
          "Jenkins pipeline fails during the build stage.",
          "GitHub Actions runner is offline.",
          "Deployment succeeds but the application is unavailable.",
          "How do you implement automatic rollback?",
          "How do you deploy without downtime?",
          "How do you securely store AWS credentials?",
          "How do you deploy different environments?",
          "How do you handle concurrent deployments?",
          "How do you implement approval before production deployment?",
          "How do you troubleshoot a slow CI/CD pipeline?"
        ]},
        { code: "23.4", title: "Docker Scenarios", items: [
          "Container exits immediately after starting.",
          "Container keeps restarting.",
          "Container cannot connect to another container.",
          "Docker image size is very large.",
          "Docker container memory usage is too high.",
          "Container cannot connect to the database.",
          "How do you persist data after container deletion?",
          "How do you debug a production container?",
          "How do you secure Docker images?",
          "How do you manage secrets in containers?"
        ]},
        { code: "23.5", title: "Kubernetes & EKS Scenarios", items: [
          "Pod is stuck in Pending.",
          "Pod is in CrashLoopBackOff.",
          "Pod is in ImagePullBackOff.",
          "Pod is getting OOMKilled.",
          "Service is not routing traffic to pods.",
          "Ingress returns 404.",
          "HPA is not scaling pods.",
          "Node becomes NotReady.",
          "How do you perform zero-downtime deployment?",
          "How do you upgrade an EKS cluster?",
          "How do you secure communication between namespaces?",
          "How do you configure persistent storage?",
          "How do you manage secrets securely?",
          "How do you troubleshoot CoreDNS?",
          "How do you recover an application after a failed deployment?"
        ]},
        { code: "23.6", title: "Terraform Scenarios", items: [
          "Terraform state file gets corrupted.",
          "Two engineers execute Terraform simultaneously.",
          "Infrastructure has manual changes.",
          "How do you import existing AWS infrastructure?",
          "How do you manage multiple environments?",
          "How do you securely manage Terraform state?",
          "Terraform plan shows unexpected resource replacement.",
          "How do you create reusable modules?",
          "How do you manage secrets in Terraform?",
          "How do you implement Terraform CI/CD?"
        ]},
        { code: "23.7", title: "Monitoring & Security Scenarios", items: [
          "Application latency suddenly increases.",
          "CloudWatch alarm is not triggering.",
          "Prometheus is not scraping metrics.",
          "Grafana dashboard shows no data.",
          "How do you centralize logs from 20 EC2 instances?",
          "How do you detect unauthorized AWS activity?",
          "How do you identify vulnerable Docker images?",
          "How do you respond to leaked AWS credentials?",
          "How do you investigate suspicious network traffic?",
          "How do you design production alerting without excessive false alarms?"
        ]}
      ],
      projects: []
    },
    {
      id: "m24", num: "24", short: "Projects", track: "practice", phase: "practice",
      priority: "hands-on", priorityLabel: "Hands-on",
      title: "Hands-on Production Projects",
      note: "Build them and document the design",
      intro: "Theory alone is insufficient for a four-year DevOps Engineer. Build these projects and document their architecture, implementation, monitoring, security, and troubleshooting.",
      layout: "capstones",
      sections: [],
      capstones: [
        { title: "AWS Three-Tier Architecture", items: [
          "VPC with public and private subnets",
          "ALB and EC2 Auto Scaling",
          "RDS Multi-AZ",
          "Route 53 and ACM",
          "CloudWatch monitoring"
        ]},
        { title: "End-to-End CI/CD Pipeline", items: [
          "GitHub webhook",
          "Jenkins pipeline",
          "SonarQube",
          "Trivy",
          "Docker and ECR",
          "Automated EC2 deployment"
        ]},
        { title: "Terraform AWS Infrastructure", items: [
          "Reusable Terraform modules",
          "Remote state in S3",
          "Multi-environment provisioning",
          "IAM and networking",
          "Terraform CI/CD"
        ]},
        { title: "Production EKS Cluster", items: [
          "Multiple namespaces",
          "Node.js microservices",
          "Helm deployments",
          "ALB ingress",
          "HPA and Karpenter",
          "Argo CD GitOps"
        ]},
        { title: "Monitoring & Observability", items: [
          "Prometheus",
          "Grafana",
          "CloudWatch",
          "Centralized logging",
          "Alertmanager",
          "Application monitoring"
        ]},
        { title: "AWS Disaster Recovery", items: [
          "Multi-AZ deployment",
          "Cross-region backup",
          "S3 replication",
          "RDS recovery",
          "Failover testing"
        ]},
        { title: "DevSecOps Pipeline", items: [
          "SAST and SCA",
          "Secret scanning",
          "Trivy image scanning",
          "Terraform security scanning",
          "Automated security gates"
        ]},
        { title: "Self-Service Deployment Platform", items: [
          "GitHub integration",
          "Automated build and deployment",
          "Docker and Kubernetes",
          "Custom domains and SSL",
          "Logs and deployment history",
          "Rollback and RBAC"
        ]}
      ]
    }
  ]
};
