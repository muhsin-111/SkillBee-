// ... existing admin logic ...

function verifyStudentLogin() {
    const u = document.getElementById('studentUser').value;
    const p = document.getElementById('studentPass').value;
    const student = studentUsers.find(s => s.user === u && s.pass === p);

    if(student) {
        const filtered = courseLessons.filter(l => l.course === student.course);
        document.getElementById('courseWelcomeTitle').innerText = student.course + " - " + student.user;
        const listDiv = document.getElementById('videoStepList');
        
        // Arrange videos step-by-step with 3D frames
        listDiv.innerHTML = filtered.length > 0 ? filtered.map((l, index) => `
            <div class="video-step-item">
                <h4>Step ${index + 1}: ${l.topic}</h4>
                <iframe class="video-frame" 
                        src="${l.link}?rel=0&modestbranding=1&showinfo=0" 
                        frameborder="0" 
                        allowfullscreen>
                </iframe>
            </div>
        `).join('') : "<p>No classes uploaded yet.</p>";
        
        closeStudentPortal();
        document.getElementById('studentClassTab').style.display = 'block';
    } else { alert("Invalid Credentials"); }
}

// ... existing dot slider logic ...