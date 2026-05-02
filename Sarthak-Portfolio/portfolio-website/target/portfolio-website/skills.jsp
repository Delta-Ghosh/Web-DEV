<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>

<%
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

        <% if ("admin".equals(role)) { %>
            <li><a href="admin/addSkill.jsp">Add Skill</a></li>
        <% } %>
    </ul>
</nav>

<section class="section show">
    <h1>My Skills</h1>

    <div class="card-container">
        <%
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement("SELECT * FROM skills");
            ResultSet rs = ps.executeQuery();

            while (rs.next()) {
        %>

        <div class="card">
            <h3><%= rs.getString("skill_name") %></h3>
            <p>Level: <%= rs.getString("level") %></p>

            <% if ("admin".equals(role)) { %>
                <br>
                <a href="admin/editSkill.jsp?id=<%= rs.getInt("id") %>">Edit</a>
                |
                <a href="DeleteSkillServlet?id=<%= rs.getInt("id") %>">Delete</a>
            <% } %>
        </div>

        <%
            }
        %>
    </div>
</section>

<script src="js/script.js"></script>
</body>
</html>