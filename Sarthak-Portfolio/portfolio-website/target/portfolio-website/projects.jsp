<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Projects</title>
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
    <h1>My Projects</h1>

    <input type="text" id="searchBox" placeholder="Search projects..." onkeyup="searchProjects()">

    <div class="card-container">

        <%
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement("SELECT * FROM projects");
            ResultSet rs = ps.executeQuery();

            while (rs.next()) {
        %>

        <div class="card project-card">
            <h3><%= rs.getString("title") %></h3>
            <p>Technology: <%= rs.getString("technology") %></p>
            <p><%= rs.getString("description") %></p>
        </div>

        <%
            }
        %>

    </div>
</section>

<script src="js/script.js"></script>
</body>
</html>