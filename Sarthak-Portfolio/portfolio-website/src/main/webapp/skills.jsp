<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>
<%@ page import="javax.servlet.http.*,javax.servlet.*" %>

<%
    String user = (String) session.getAttribute("user");
    String role = (String) session.getAttribute("role");
%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Skills</title>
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

        <% if (user != null) { %>
            <% if ("admin".equalsIgnoreCase(role)) { %>
                <li><a href="dashboard.jsp">Admin Panel</a></li>
                <li><a href="admin/addSkill.jsp">Add Skill</a></li>
            <% } %>
            <li><a href="LogoutServlet">Logout</a></li>
        <% } else { %>
            <li><a href="login.jsp">Login</a></li>
            <li><a href="register.jsp">Register</a></li>
        <% } %>
    </ul>
</nav>

<section class="section show">
    <h1>My Skills</h1>

    <% if ("admin".equalsIgnoreCase(role)) { %>
        <div class="hero-buttons">
            <a href="admin/addSkill.jsp" class="btn">Add Skill</a>
        </div>
    <% } %>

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
            <p><strong>Level:</strong> <%= rs.getString("level") %></p>

            <% if ("admin".equalsIgnoreCase(role)) { %>
                <br><br>
                <a href="admin/editSkill.jsp?id=<%= rs.getInt("id") %>">Edit</a>
                |
                <a href="DeleteSkillServlet?id=<%= rs.getInt("id") %>" 
                   onclick="return confirm('Are you sure you want to delete this skill?');">
                   Delete
                </a>
            <% } %>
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

<script src="js/script.js"></script>
</body>
</html>