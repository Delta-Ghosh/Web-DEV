<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Contact</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div id="pageTransition">
    <h1>RONIN</h1>
    <p>LOADING NEXT PAGE...</p>
</div>

<nav>
    <h2>Sarthak Portfolio</h2>
    <ul>
        <li><a href="index.jsp">Home</a></li>
        <li><a href="about.jsp">About</a></li>
        <li><a href="skills.jsp">Skills</a></li>
        <li><a href="projects.jsp">Projects</a></li>
        <li><a href="education.jsp">Education</a></li>
        <li><a href="contact.jsp">Contact</a></li>
    </ul>
</nav>
<section class="section show">
<section class="section">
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