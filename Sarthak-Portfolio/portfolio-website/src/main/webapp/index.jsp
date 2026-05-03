<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>
<%@ page import="javax.servlet.http.*,javax.servlet.*" %>

<%
    String user = (String) session.getAttribute("user");
    String role = (String) session.getAttribute("role");
    String username = (String) session.getAttribute("username");

    if (user == null) {
        response.sendRedirect("login.jsp");
        return;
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

<div id="loader">
    <div class="loader-box">
        <h1>RONIN</h1>
        <p>INITIALIZING PORTFOLIO</p>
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

        <% if ("admin".equalsIgnoreCase(role)) { %>
            <li><a href="dashboard.jsp">Admin Panel</a></li>
        <% } %>

        <li><a href="LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section id="home" class="hero">
    <div class="hero-overlay"></div>

    <div class="hero-content">
        <p class="tagline typing-text">RONIN PORTFOLIO</p>
        <h1>SARTHAK <span>GHOSH</span></h1>

        <p class="subtitle">
            Welcome, <strong><%= username != null ? username : user %></strong><br>
            Computer Science Student | Web Developer | Data Enthusiast
        </p>

        <div class="hero-buttons">
            <a href="#projects" class="btn nav-link">Explore Work</a>
            <a href="#contact" class="btn ghost nav-link">Contact Me</a>

            <% if ("admin".equalsIgnoreCase(role)) { %>
                <a href="dashboard.jsp" class="btn">Admin Dashboard</a>
            <% } %>
        </div>
    </div>

    <div class="vertical-text">CODE • HONOR • DISCIPLINE</div>
</section>

<section id="about" class="section" style="background-image: url('images/about-bg.jpg');">
    <h1>About Me</h1>
    <p>
        I am Sarthak Ghosh, a Computer Science Engineering student interested in web development,
        programming, databases, and data analytics. I enjoy building modern digital experiences
        with clean design and practical functionality.
    </p>
</section>

<section id="skills" class="section" style="background-image: url('images/skills-bg.jpg');">
    <h1>Skills</h1>

    <div class="card-container">
        <%
            try {
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement("SELECT * FROM skills ORDER BY id DESC");
                ResultSet rs = ps.executeQuery();

                while (rs.next()) {
        %>

        <div class="card">
            <h3><%= rs.getString("skill_name") %></h3>
            <p><%= rs.getString("level") %></p>
        </div>

        <%
                }
            } catch (Exception e) {
                e.printStackTrace();
        %>
            <p style="color:red;">Unable to load skills.</p>
        <%
            }
        %>
    </div>
</section>

<section id="projects" class="section" style="background-image: url('images/projects-bg.jpg');">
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

<section id="education" class="section" style="background-image: url('images/education-bg.jpg');">
    <h1>Education</h1>

    <div class="card-container">
        <div class="card">
            <h3>B.Tech CSE</h3>
            <p>Techno India University | 2027 (CGPA 8.01)</p>
        </div>

        <div class="card">
            <h3>Diploma Mechanical</h3>
            <p>Central Calcutta Polytechnic | 2023 (Percentage 82.9%)</p>
        </div>
    </div>
</section>

<section id="contact" class="section" style="background-image: url('images/contact-bg.jpg');">
    <h1>Contact Me</h1>

    <form action="ContactServlet" method="post" onsubmit="return validateContactForm()">
        <input type="text" id="name" name="name" placeholder="Enter your name" required>
        <input type="email" id="email" name="email" placeholder="Enter your email" required>
        <textarea id="message" name="message" placeholder="Enter your message" required></textarea>
        <button type="submit">Send Message</button>
    </form>
</section>

<script src="js/script.js"></script>
</body>
</html>