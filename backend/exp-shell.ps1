$ExpData = @{
    Type = "Experience"
    Exp1 = "Softscience Tech Private Limited"
    Date1 = "Sept 2025 - Present"
    Desg1 = "Software Engineer"
    Desc1 = "End-to-End Product Ownership: Spearheading the development of an E-NACH (Automated Payments) platform using Node.js, PostgreSQL, and Drizzle ORM; responsible for the full lifecycle from architectural design to deployment."
    Desc2 = "Security & Access Control: Designed a modular User Access Management (UAM) system with RBAC, ensuring secure
transaction handling and adhering to the principle of least privilege."
    Desc3 = "Full-Stack Optimization: Engineered and launched the corporate platform, achieving 100/100 Lighthouse scores in accessi
bility and best practices through meticulous frontend optimization and SEO strategies."
    Desc4 = "Architecting the Enach payment module with a focus on high availability; currently integrating Redis for L2 caching and
implementing rate-limiting to manage high-concurrency transaction flows."
    Desc5 = "Designed a unified Bills & Payments system architecture with shared backend APIs, enabling consistent bill lifecycle man
agement, idempotent payment processing, and real-time synchronization across clients using webhooks and polling mechanisms."
    
    Exp2 = "Maruti Suzuki India Limited"
    Date2 = "March 2025 - Sept 2025"
    Desg2 = "Software Engineer Intern"
    Des1 = "Cloud Infrastructure Ownership: Developed a cloud cost optimization dashboard using Python, React, and Terraform,
successfully reducing AWS/Azure idle resource spend by 20%."
    Des2 = "Security Auditing: Audited IAM roles and permissions across 20+ AWS accounts, reduced potential attack vectors by 15%
through enhanced security best practices and optimized access alignment."
    Des3 = "Automation & Resilience: Built real-time cost-anomaly detection and disaster recovery workflows using AWS Lambda and
CloudWatch, ensuring 100% visibility into infrastructure spend."
    Des4 = " Infrastructure as Code (IaC): Spearheaded the automation of resource provisioning and disaster recovery workflows using
Terraform and AWS Lambda; accelerated deployment cycles and strengthened data resilience through S3 versioning."
}

$json = $ExpData | ConvertTo-Json -Depth 10
[Console]::WriteLine("||DATA_STREAM||$json")