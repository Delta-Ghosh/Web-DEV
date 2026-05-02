<%
    if(session.getAttribute("user") == null){
        response.sendRedirect("login.jsp");
    }
%>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Sarthak Portfolio</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>

<div id="loader" style="position:fixed; inset:0; background:#000; z-index:999999999; display:flex; align-items:center; justify-content:center;">
    <div style="text-align:center;">
        <h1 style="color:#ff101c; font-size:90px; letter-spacing:12px; text-shadow:0 0 35px red; margin:0;">
            RONIN
        </h1>
        <p style="color:white; letter-spacing:5px; margin-top:20px;">
            INITIALIZING PORTFOLIO
        </p>
    </div>
</div>

<audio id="clickSound" src="sounds/cyber-click.mp3"></audio>

<div id="pageTransition">
    <h1>RONIN</h1>
    <p>LOADING NEXT PAGE...</p>
</div>

<div class="cursor-glow"></div>

<nav>
    <h2 class="logo">
    <span>Sarthak</span> <b>Portfolio</b>
</h2>
    <ul>
        <li><a href="#home" class="nav-link">Home</a></li>
        <li><a href="#about" class="nav-link">About</a></li>
        <li><a href="#skills" class="nav-link">Skills</a></li>
        <li><a href="#projects" class="nav-link">Projects</a></li>
        <li><a href="#education" class="nav-link">Education</a></li>
        <li><a href="#contact" class="nav-link">Contact</a></li>
        <li><a href="login.jsp">Login</a></li>
        <li><a href="register.jsp">Register</a></li>
    </ul>
</nav>

<section id="home" class="hero">
    <div class="hero-overlay"></div>

    <div class="hero-content">
        <p class="tagline typing-text">RONIN PORTFOLIO</p>
        <h1>SARTHAK <span>GHOSH</span></h1>
        <p class="subtitle">
            Computer Science Student | Web Developer | Data Enthusiast<br>
            Crafting high-performance digital experiences with precision and discipline.
        </p>

        <div class="hero-buttons">
            <a href="#projects" class="btn nav-link">Explore Work</a>
            <a href="#contact" class="btn ghost nav-link">Contact Me</a>
        </div>
    </div>

    <div class="vertical-text">CODE • HONOR • DISCIPLINE</div>
</section>

<section id="about" class="section">
    <h1>About Me</h1>
    <p>
        I am Sarthak Ghosh, a Computer Science Engineering student interested in web development,
        programming, databases, and data analytics. I enjoy building modern digital experiences
        with clean design and practical functionality.
    </p>
</section>

<section id="skills" class="section">
    <h1>Skills</h1>
    <div class="card-container">
        <div class="card"><h3>Java</h3><p>Servlets, JSP, JDBC</p></div>
        <div class="card"><h3>Frontend</h3><p>HTML, CSS, JavaScript</p></div>
        <div class="card"><h3>Database</h3><p>MySQL, PostgreSQL, MongoDB</p></div>
        <div class="card"><h3>Tools</h3><p>VS Code, Maven, Tomcat</p></div>
    </div>
</section>

<section id="projects" class="section">
    <h1>Projects</h1>
    <div class="card-container">
        <div class="card">
            <h3>Portfolio Website</h3>
            <p>Dynamic personal portfolio using JSP, Servlets, JDBC, and MySQL.</p>
        </div>
        <div class="card">
            <h3>E-Commerce Website</h3>
            <p>Frontend-based shopping website with modern UI structure.</p>
        </div>
        <div class="card">
            <h3>Universal Downloader</h3>
            <p>Tool-based project focused on downloading digital content.</p>
        </div>
    </div>
</section>

<section id="education" class="section">
    <h1>Education</h1>
    <div class="card-container">
        <div class="card">
            <h3>B.Tech CSE</h3>
            <p>Techno India University | 2027 (CGPA 8.01)</p>
        </div>
        <div class="card">
            <h3>Diploma Mechanical</h3>
            <p>Central Calcutta Polytechnic | 2023 (Percentage 82.9% )</p>
        </div>
    </div>
</section>

<section id="contact" class="section">
    <h1>Contact Me</h1>
    <form action="ContactServlet" method="post" onsubmit="return validateContactForm()">
        <input type="text" id="name" name="name" placeholder="Enter your name">
        <input type="email" id="email" name="email" placeholder="Enter your email">
        <textarea id="message" name="message" placeholder="Enter your message"></textarea>
        <button type="submit">Send Message</button>
    </form>
</section>

<script src="js/script.js"></script>
</body>
</html>