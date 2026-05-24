Clear-Host

$ContactData = @{
    Type = "Contact"

    Heading = "Connect With Me"

    Email = "mittalayush2003@gmail.com"
    Phone = "+91-9810229141"

    Location = "Gurugram, Haryana"

    Socials = @{
        GitHub = "https://github.com/ayushmittal0608"
        LinkedIn = "https://www.linkedin.com/in/ayush-mittal-1b2059228/"
        LeetCode = "https://leetcode.com/u/mittalayush2003/"
    }

    Availability = @{
        Status = "Working..."
        Roles = @(
            "Software Engineer",
            "Backend Engineer",
            "Full Stack Developer",
            "Systems Engineer"
        )
    }

    Message = @(
        "Feel free to reach out regarding communication, collaborations, guidance from me, teaching me something new, or interesting projects.",
        "I enjoy building scalable systems, infrastructure-heavy products, and performance-driven applications."
    )


}


$json = $ContactData | ConvertTo-Json -Depth 10

[Console]::WriteLine("||DATA_STREAM||$json")