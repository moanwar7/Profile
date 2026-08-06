// ===============================
// Personal Information
// ===============================

document.getElementById("name").textContent =
"Mohamed Anwar";

document.getElementById("college").textContent =
"Faculty of Engineering - Mansoura University";

document.getElementById("major").textContent =
"Mechatronics Engineering";

// ===============================
// Contact Information
// ===============================

document.getElementById("phone").textContent =
"📱 +20 1028792082";

document.getElementById("email").textContent =
"📧 anwermohaamed1@gmail.com";

document.getElementById("location").textContent =
"📍 Egypt";

// ===============================
// About Me
// ===============================

document.getElementById("message").textContent =
"I am a passionate Mechatronics Engineering student with a strong interest in Embedded Systems, IoT, and Mechanical Design. I enjoy learning new technologies, building practical engineering projects, and continuously improving my technical and leadership skills. I am currently excited to be part of the Samsung Innovation Campus (SIC 801) IoT Training Program.";

// ===============================
// Interests
// ===============================

const interests = [

    "Internet of Things (IoT)",

    "Embedded Systems",

    "Mechanical Design",

    "SolidWorks",

    "Artificial Intelligence",

    "Robotics",

    "Entrepreneurship"

];

const interestList = document.getElementById("interests");

interests.forEach(function(interest){

    let item = document.createElement("li");

    item.textContent = interest;

    interestList.appendChild(item);

});

// ===============================
// Technical Skills
// ===============================

const skills = [

    "SolidWorks",

    "C Programming",

    "Arduino",

    "Embedded Systems",

    "MATLAB",

    "Microsoft Office",

    "Canva",

    "Video Editing",

    "Git",

    "GitHub"

];

const skillsContainer = document.getElementById("skills");

skills.forEach(function(skill){

    let badge = document.createElement("div");

    badge.className = "skill";

    badge.textContent = skill;

    skillsContainer.appendChild(badge);

});

// ===============================
// Social Links
// ===============================

document.getElementById("github").innerHTML =
`<a href="https://github.com/moanwar7" target="_blank">
🐱 GitHub Profile
</a>`;

document.getElementById("linkedin").innerHTML =
`<a href="https://www.linkedin.com/in/mohamed-anwer2/" target="_blank">
💼 LinkedIn Profile
</a>`;