function analyzeResume() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let skillsInput = document.getElementById("skills").value.toLowerCase();
    let role = document.getElementById("role").value;
    let experience = parseInt(document.getElementById("experience").value);

    let resultDiv = document.getElementById("result");
    let progressBar = document.getElementById("progressBar");

    // Basic Validation
    if(name === "" || email === "" || phone === "" || skillsInput === "" || role === ""){
        resultDiv.innerHTML = "⚠ Please fill all required fields!";
        resultDiv.style.color = "orange";
        progressBar.style.width = "0%";
        return;
    }

    if(!email.includes("@")){
        resultDiv.innerHTML = "⚠ Invalid Email!";
        resultDiv.style.color = "red";
        progressBar.style.width = "0%";
        return;
    }

    if(phone.length !== 10){
        resultDiv.innerHTML = "⚠ Phone must be 10 digits!";
        resultDiv.style.color = "red";
        progressBar.style.width = "0%";
        return;
    }

    let skills = skillsInput.split(",").map(skill => skill.trim());
    let score = 0;
    let missingSkills = [];

    let requiredSkills = [];

    if(role === "frontend"){
        requiredSkills = ["html", "css", "javascript"];
    }
    else if(role === "backend"){
        requiredSkills = ["java", "python", "sql"];
    }

    // Skill matching
    requiredSkills.forEach(skill => {
        if(skills.includes(skill)){
            score += 20;
        } else {
            missingSkills.push(skill);
        }
    });

    // Experience scoring
    if(experience >= 3){
        score += 30;
    }
    else if(experience >= 1){
        score += 15;
    }

    let percentage = score;
    progressBar.style.width = percentage + "%";

    if(percentage >= 60){
        resultDiv.style.color = "green";
        resultDiv.innerHTML = `
            ✅ <b>${name}</b> is Shortlisted! <br>
            Score: ${percentage}% <br>
            Missing Skills: ${missingSkills.length ? missingSkills.join(", ") : "None"}
        `;
    }
    else{
        resultDiv.style.color = "red";
        resultDiv.innerHTML = `
            ❌ <b>${name}</b> is Not Shortlisted <br>
            Score: ${percentage}% <br>
            Missing Skills: ${missingSkills.join(", ")}
        `;
    }
}