function analyzeResume() {

    let jobDesc = document.getElementById("jobDesc").value.toLowerCase();
    let fileInput = document.getElementById("resumeFile");

    if (!jobDesc) {
        alert("Please enter job description.");
        return;
    }

    if (fileInput.files.length === 0) {
        alert("Please upload your resume file.");
        return;
    }

    let file = fileInput.files[0];

    let reader = new FileReader();

    reader.onload = function(event) {

        let resume = event.target.result.toLowerCase();

        processAnalysis(jobDesc, resume);
    };

    reader.readAsText(file);
}
function processAnalysis(jobDesc, resume) {

    let jobWords = jobDesc.split(/\W+/);
    let resumeWords = resume.split(/\W+/);

    let jobSet = new Set(jobWords);
    let resumeSet = new Set(resumeWords);

    let matchCount = 0;
    let matchedSkills = [];
    let missingSkills = [];

    jobSet.forEach(word => {
        if (resumeSet.has(word) && word.length > 2) {
            matchCount++;
            matchedSkills.push(word);
        } else if (word.length > 2) {
            missingSkills.push(word);
        }
    });

    let matchPercentage = (matchCount / jobSet.size) * 100;

    document.getElementById("result").innerHTML = `
        <p>Match Score: ${matchPercentage.toFixed(2)}%</p>
        <p>Matched Keywords: ${matchedSkills.join(", ")}</p>
        <p>Missing Keywords: ${missingSkills.slice(0,10).join(", ")}</p>
    `;
}

