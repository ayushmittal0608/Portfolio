Clear-Host

$ProjectsData = @{
    Type = "Projects"
    P1 = "DApp | Decentralized Liquidity Pool Protocol"
    S1 = "Solidity, TypeScript, React, Hardhat, ethers.js, Anvil"
    L1 = "https://github.com/ayushmittal0608/DApp"
    P2 = "Rate Limiter | Server Crash Preventing Tool"
    S2 = "Java, System Design"
    L2 = "https://github.com/ayushmittal0608/Rate-Limiter"
    Note1 = "I don't have an expertise in Java, it was just exploration in java and I have built this tool not for showing expertise but for auto crash prevention."
    P3 = "GitStats | Developer Productivity Tool"
    S3 = "Node.js, Express.js, TypeScript, GitHub API, GitLab API, Docker"
    L3 = "https://github.com/ayushmittal0608/GitStatsManagement"
    P4 = "Book | Book Management Tool"
    S4 = "React.js, MongoDB, Express.js, Node.js, JWT, BCrypt"
    L4 = "https://github.com/ayushmittal0608/Book"
    P5 = "Voicy | AI-Driven Voice Interface"
    S5 = "React.js, Node.js, Express.js, Web Speech API, Gemini API"
    L5 = "https://github.com/ayushmittal0608/VoiceChatApp"
    P6 = "Face Recognition & Attendance System | Attendance Productivity Tool"
    S6 = "Python, OpenCV, Firebase"
    L6 = "https://github.com/ayushmittal0608/Face-Recognition-with-Real-Time-Database"
    P7 = "Express Server | Website Route Management Tool"
    S7 = "C++, System Design, Net, HTTP, Sockets"
    L7 = "https://github.com/ayushmittal0608/Express_Server_CPP"
    P8 = "Medisphere | Healthcare Management System"
    S8 = "Node.js, MongoDB, Razorpay API, Google Sheets API"
    L8 = "https://github.com/ayushmittal0608/Med-Website"
}

$json = $ProjectsData | ConvertTo-Json -Depth 10
[Console]::WriteLine("||DATA_STREAM||$json")