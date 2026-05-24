Clear-Host

$imagePath = "../../public/ayush-image.png"
$pdfPath = "../../public/resume.pdf"

$ProfileData = @{
    Type = "Portfolio"
    Name = "Ayush Mittal"
    Title = "Software Engineer"

    Image = $imagePath
    PDF = $pdfPath

    Desc1 = "I'm passionate about building scalable web applications and solving real-world problems through clean and efficient code."
    Desc2 = "I am currently working as a Software Engineer at Softscience Tech Private Limited, an early-stage fintech startup."
    Desc3 = "I work on designing and building scalable backend systems for fintech products with a focus on performance, reliability, and cost-efficient architecture."
    
    Location = "Gurugram"
    Education = "B.Tech"
    Focus = "Development"
    Status = "Building..."

    CoreExpertise = @(
        "System Design & Infrastructure Engineering",
        "Algorithmic Problem Solving & Fintech Systems",
        "High-Performance Low-Latency UI Systems"
    )

    Projects = @{
        "Automated Financial Infrastructure" = "Node.js, PostgreSQL, Drizzle ORM"
        "Interaction Engine" = "Zero-dependency 2D physics UI framework"
        "NoFeeSwap Protocol" = "Solidity, Hardhat, ethers.js"
    }

    TechStack = @{
        Languages = @("Node.js", "TypeScript", "Solidity", "C++", "React")
        Infra = @("Kafka", "RabbitMQ", "PostgreSQL", "AWS")
    }
}

$json = $ProfileData | ConvertTo-Json -Depth 10
[Console]::WriteLine("||DATA_STREAM||$json")