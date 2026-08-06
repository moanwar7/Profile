document.getElementById("name").textContent =
    "Mohamed Anwar";

document.getElementById("college").textContent =
    "Faculty of Engineering - Mansoura University";

document.getElementById("major").textContent =
    "Mechatronics Engineering";

document.getElementById("phone").textContent =
    "📱 Phone: +20 1099027876";

document.getElementById("email").textContent =
    "📧 Email: anwermohaamed1@gmail.com";

document.getElementById("location").textContent =
    "📍 Location: Kafr El-Sheikh, Egypt";

const interests = [
    "Internet of Things (IoT)",
    "Embedded Systems",
    "Mechatronics",
    "Programming",
    "Artificial Intelligence"
];

const list = document.getElementById("interests");

for (let i = 0; i < interests.length; i++) {
    const item = document.createElement("li");
    item.textContent = interests[i];
    list.appendChild(item);
}

document.getElementById("message").textContent =
    "I am excited to begin my training in the Internet of Things (IoT) track at Samsung Innovation Campus (SIC 801). I look forward to learning new technologies, improving my technical skills, and gaining practical experience that will help me build a successful career in Mechatronics and IoT.";

document.getElementById("github").textContent =
    "GitHub: https://github.com/moanwar7";

document.getElementById("linkedin").textContent =
    "LinkedIn: https://www.linkedin.com/in/mohamed-anwer2/";
const skills = [
    "SolidWorks",
    "C Programming",
    "Arduino",
    "Embedded Systems",
    "MATLAB",
    "Microsoft Office",
    "Canva",
    "Video Editing"
];

const skillsContainer = document.getElementById("skills");

skills.forEach(skill => {

    const box = document.createElement("div");

    box.className = "skill";

    box.textContent = skill;

    skillsContainer.appendChild(box);

});    