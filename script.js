
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pavithra | Portfolio</title>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'Poppins', sans-serif;
    background: #17133d;
    color: white;
}

html {
    scroll-padding-top: 80px;
}

nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: #211b50;
    border-bottom: 3px solid #ff3cac;
    padding: 18px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
}

.logo {
    font-size: 23px;
    font-weight: 800;
    white-space: nowrap;
}

.logo span {
    color: #ff3cac;
}

nav ul {
    display: flex;
    list-style: none;
    gap: 22px;
    flex-wrap: wrap;
}

nav a {
    color: white;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
}

nav a:hover {
    color: #ff3cac;
}

section {
    padding: 75px 8%;
}

h2 {
    text-align: center;
    font-size: 35px;
    margin-bottom: 35px;
}

h2 span {
    color: #ff3cac;
}

/* HOME */

.home {
    min-height: 570px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    background: linear-gradient(120deg, #251b66, #48165e);
}

.home-content {
    max-width: 650px;
}

.home-content h3 {
    color: #ff3cac;
    font-size: 23px;
}

.home-content h1 {
    font-size: clamp(38px, 6vw, 65px);
    line-height: 1.2;
    margin: 12px 0;
    overflow-wrap: anywhere;
}

.home-content h1 span {
    background: linear-gradient(90deg, #ff3cac, #a477ff);
    color: transparent;
    background-clip: text;
}

.home-content h4 {
    color: #d6caff;
    margin: 15px 0;
}

.home-content p {
    color: #ddd5ff;
    line-height: 1.8;
}

.buttons {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    margin-top: 25px;
}

.btn {
    display: inline-block;
    padding: 12px 22px;
    border-radius: 30px;
    background: linear-gradient(90deg, #ff3cac, #784bff);
    color: white;
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
}

.btn:hover {
    transform: translateY(-4px);
    box-shadow: 0 5px 20px #ff3cac66;
}

.btn.outline {
    background: transparent;
    border: 2px solid #ff3cac;
}

.profile {
    width: 260px;
    height: 260px;
    flex-shrink: 0;
    border-radius: 50%;
    padding: 7px;
    background: linear-gradient(135deg, #ff3cac, #784bff);
}

.profile img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid #211b50;
}

/* ABOUT */

#about {
    background: #211b50;
}

.about-content {
    max-width: 850px;
    margin: auto;
    background: #302765;
    padding: 30px;
    border-radius: 20px;
    border: 1px solid #624b9c;
}

.about-content p {
    line-height: 1.9;
    color: #e0d9ff;
}

.about-content p + p {
    margin-top: 12px;
}

/* SKILLS */

#skills {
    background: #eee8ff;
    color: #211b50;
}

.skills-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 20px;
}

.skill-card {
    background: white;
    padding: 25px;
    text-align: center;
    border-radius: 18px;
    box-shadow: 0 5px 18px #24145b18;
    transition: 0.3s;
}

.skill-card:hover {
    transform: translateY(-8px);
}

.skill-card h3 {
    color: #7041d8;
    margin-bottom: 8px;
}

.skill-card p {
    font-size: 14px;
    color: #655b85;
}

/* PROJECTS */

#projects {
    background: #17133d;
}

.project-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 22px;
}

.project-card {
    background: #302765;
    padding: 25px;
    border-radius: 20px;
    border: 1px solid #604b9d;
    transition: 0.3s;
}

.project-card:hover {
    transform: translateY(-7px);
    border-color: #ff3cac;
}

.project-card h3 {
    color: #ff70bb;
    margin-bottom: 12px;
}

.project-card p {
    color: #ddd5ff;
    line-height: 1.7;
    font-size: 14px;
    margin-bottom: 20px;
}

/* CERTIFICATES */

#certificates {
    background: #211b50;
}

.cert-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 20px;
}

.cert-card {
    background: #302765;
    border-radius: 18px;
    padding: 25px;
    text-align: center;
    border: 1px solid #654ca5;
}

.cert-card h3 {
    color: #ff70bb;
    margin-bottom: 10px;
}

.cert-card p {
    color: #e0d9ff;
    font-size: 14px;
    margin-bottom: 15px;
}

.cert-card img {
    width: 100%;
    border-radius: 10px;
    margin-bottom: 12px;
}

/* RESUME */

#resume {
    background: #eee8ff;
    color: #211b50;
    text-align: center;
}

#resume p {
    margin-bottom: 22px;
}

/* CONTACT */

#contact {
    background: linear-gradient(120deg, #30206d, #751b75);
    text-align: center;
}

.contact-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 18px;
}

.contact-card {
    background: white;
    color: #211b50;
    padding: 25px;
    border-radius: 18px;
}

.contact-card h3 {
    color: #784bff;
    margin-bottom: 10px;
}

.contact-card a {
    color: #7041d8;
    overflow-wrap: anywhere;
}

/* FOOTER */

footer {
    background: #100d2d;
    text-align: center;
    padding: 22px;
    color: #c9c0ed;
    font-size: 14px;
}

@media(max-width: 800px) {
    nav {
        flex-direction: column;
    }

    nav ul {
        justify-content: center;
        gap: 12px;
    }

    .home {
        flex-direction: column-reverse;
        text-align: center;
        padding-top: 55px;
    }

    .profile {
        width: 210px;
        height: 210px;
    }

    .buttons {
        justify-content: center;
    }

    section {
        padding: 55px 6%;
    }
}

@media(max-width: 400px) {
    nav ul {
        gap: 9px;
    }

    nav a {
        font-size: 12px;
    }
}
</style>
</head>

<body>

<!-- NAVIGATION -->

<nav>
    <div class="logo">Pavithra<span>.</span></div>

    <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#resume">Resume</a></li>
        <li><a href="#contact">Contact</a></li>
    </ul>
</nav>

<!-- HOME -->

<section class="home" id="home">

    <div class="home-content">

        <h3>Hello, I am</h3>

        <h1><span>Boncheruvu</span> Pavithra</h1>

        <h4>B.Tech CSE Student | Aspiring Software Developer</h4>

        <p>
            Motivated Computer Science Engineering student interested
            in programming and software development. I enjoy learning
            new technologies and improving my technical skills.
        </p>

        <div class="buttons">

            <a href="#projects" class="btn">
                View My Projects
            </a>

            <a href="Pavithra-Resume.pdf"
               class="btn outline"
               download>
                Download Resume
            </a>

        </div>

    </div>

    <div class="profile">
        <!-- Replace profile.jpg with your actual photo filename -->
        <img src="profile.jpg" alt="Pavithra Profile Photo">
    </div>

</section>

<!-- ABOUT -->

<section id="about">

    <h2>About <span>Me</span></h2>

    <div class="about-content">

        <p>
            Hello! I am Pavithra, a B.Tech Computer Science and
            Engineering student at Madanapalle Institute of Technology
            and Science (MITS).
        </p>

        <p>
            I am currently pursuing my third year. I am interested in
            Java programming, Python, web development and learning
            new technologies.
        </p>

        <p>
            My goal is to become a skilled software developer and
            continuously improve my technical and problem-solving skills.
        </p>

    </div>

</section>

<!-- SKILLS -->

<section id="skills">

    <h2>Technical <span>Skills</span></h2>

    <div class="skills-container">

        <div class="skill-card">
            <h3>Java</h3>
            <p>Core Java and OOP concepts</p>
        </div>

        <div class="skill-card">
            <h3>Python</h3>
            <p>Basic Python programming</p>
        </div>

        <div class="skill-card">
            <h3>HTML</h3>
            <p>Web page structure</p>
        </div>

        <div class="skill-card">
            <h3>CSS</h3>
            <p>Web page styling</p>
        </div>

        <div class="skill-card">
            <h3>JavaScript</h3>
            <p>Basic programming and DOM</p>
        </div>

        <div class="skill-card">
            <h3>SQL</h3>
            <p>Database fundamentals</p>
        </div>

    </div>

</section>

<!-- PROJECTS -->

<section id="projects">

    <h2>My <span>Projects</span></h2>

    <div class="project-container">

        <div class="project-card">

            <h3>Event Booking Website</h3>

            <p>
                A web-based event booking application where users
                can explore events, view event details and book tickets.
            </p>

            <a href="https://ticket-booking-z2df.onrender.com/"
               target="_blank"
               rel="noopener"
               class="btn">
                Live Demo
            </a>

        </div>

        <div class="project-card">

            <h3>ERCN Project</h3>

            <p>
                Fault-Tolerant Emergency Communication Network.
                Uses routing algorithms and networking protocols
                to support communication during network failures.
            </p>

            <a href="https://github.com/"
               target="_blank"
               rel="noopener"
               class="btn">
                GitHub
            </a>

        </div>

        <div class="project-card">

            <h3>Portfolio Website</h3>

            <p>
                My personal portfolio website showcasing my
                introduction, technical skills, projects and certificates.
            </p>

            <a href="#home" class="btn">
                View Portfolio
            </a>

        </div>

    </div>

</section>

<!-- CERTIFICATES -->

<section id="certificates">

    <h2>My <span>Certificates</span></h2>

    <div class="cert-container">

        <div class="cert-card">
            <!-- Replace certificate1.jpg with your certificate image -->
            <img src="certificate1.jpg"
                 alt="Python Certificate">

            <h3>Python Certificate</h3>

            <p>Add your actual Python certificate here.</p>
        </div>

        <div class="cert-card">

            <img src="certificate2.jpg"
                 alt="NPTEL Certificate">

            <h3>NPTEL Certificate</h3>

            <p>Add your actual NPTEL certificate here.</p>
        </div>

        <div class="cert-card">

            <img src="certificate3.jpg"
                 alt="AI and Data Analytics Certificate">

            <h3>AI and Data Analytics</h3>

            <p>Add your actual training certificate here.</p>
        </div>

    </div>

</section>

<!-- RESUME -->

<section id="resume">

    <h2>My <span>Resume</span></h2>

    <p>
        Download my resume to know more about my education,
        technical skills and projects.
    </p>

    <a href="Pavithra-Resume.pdf"
       download
       class="btn">
        Download Resume
    </a>

</section>

<!-- CONTACT -->

<section id="contact">

    <h2>Contact <span>Me</span></h2>

    <div class="contact-container">

        <div class="contact-card">
            <h3>Email</h3>
            <p>Replace this with your email address.</p>
        </div>

        <div class="contact-card">
            <h3>GitHub</h3>
            <a href="https://github.com/"
               target="_blank"
               rel="noopener">
                My GitHub Profile
            </a>
        </div>

        <div class="contact-card">
            <h3>LinkedIn</h3>
            <a href="https://www.linkedin.com/"
               target="_blank"
               rel="noopener">
                My LinkedIn Profile
            </a>
        </div>

    </div>

</section>

<footer>
    <p>© 2026 Pavithra | Personal Portfolio</p>
    <p>Designed with ❤️ by Pavithra</p>
</footer>

</body>
</html>
