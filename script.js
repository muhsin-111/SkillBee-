let courseLessons = [];
let studentUsers = [];
let currentSelectedCourse = "";

// Initialize Instructor Slider Dots
window.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('instructorSlider');
    const dots = document.querySelectorAll('.dot');
    if(slider) {
        slider.addEventListener('scroll', () => {
            const activeIndex = Math.round(slider.scrollLeft / (slider.querySelector('.worker-card').offsetWidth + 20));
            dots.forEach((dot, index) => dot.classList.toggle('active', index === activeIndex));
        });
    }
});

function toggleAdminMenu() {
    const menu = document.getElementById('adminMenu');
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}

function openStudentPortal(courseName) { 
    currentSelectedCourse = courseName;
    document.getElementById('enrollCourseName').innerText = "Book: " + courseName;
    document.getElementById('studentLoginPortal').style.display = 'block'; 
}

function bookViaWhatsApp() {
    window.open(`https://wa.me/917907287563?text=I want to book the ${currentSelectedCourse} class`, '_blank');
}

function verifyStudentLogin() {
    const u = document.getElementById('studentUser').value;
    const p = document.getElementById('studentPass').value;
    const student = studentUsers.find(s => s.user === u && s.pass === p);
    if(student) {
        const filtered = courseLessons.filter(l => l.course === student.course);
        const listDiv = document.getElementById('videoStepList');
        listDiv.innerHTML = filtered.map((l, i) => `
            <div class="video-step-item">
                <h4 style="color:var(--teal)">Class ${i+1}: ${l.topic}</h4>
                <iframe class="video-frame" src="${l.link}?modestbranding=1&rel=0" frameborder="0" allowfullscreen></iframe>
            </div>`).join('');
        document.getElementById('studentLoginPortal').style.display = 'none';
        document.getElementById('studentClassTab').style.display = 'block';
    } else { alert("Login Failed"); }
}

// Admin Logic for admin.html
function checkLogin() {
    if(document.getElementById('adminUser').value === "admin" && document.getElementById('adminPass').value === "skillbee2026") {
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('managementTab').style.display = 'block';
    } else { alert("Access Denied"); }
}

function addCourseClass() {
    const course = document.getElementById('contentCourse').value;
    const topic = document.getElementById('classTopic').value;
    const link = document.getElementById('youtubeLink').value;
    if(topic && link) {
        courseLessons.push({ id: Date.now(), course, topic, link });
        updateAdminTables();
        alert("Video Uploaded!");
    }
}

function addStudentAccess() {
    const user = document.getElementById('stdUser').value;
    const pass = document.getElementById('stdPass').value;
    const course = document.getElementById('stdCourse').value;
    if(user && pass) {
        studentUsers.push({ id: Date.now(), user, pass, course });
        updateAdminTables();
        alert("Student Added!");
    }
}

function updateAdminTables() {
    document.getElementById('videoTableBody').innerHTML = courseLessons.map(l => `<tr><td>${l.course}</td><td>${l.topic}</td><td><button onclick="deleteLesson(${l.id})">Del</button></td></tr>`).join('');
    document.getElementById('studentTableBody').innerHTML = studentUsers.map(s => `<tr><td>${s.user}</td><td>${s.course}</td><td><button onclick="deleteStudent(${s.id})">Del</button></td></tr>`).join('');
}

function deleteLesson(id) { courseLessons = courseLessons.filter(l => l.id !== id); updateAdminTables(); }
function deleteStudent(id) { studentUsers = studentUsers.filter(s => s.id !== id); updateAdminTables(); }

// Modal Closing
function closeStudentPortal() { document.getElementById('studentLoginPortal').style.display = 'none'; }
function closeClassTab() { document.getElementById('studentClassTab').style.display = 'none'; }