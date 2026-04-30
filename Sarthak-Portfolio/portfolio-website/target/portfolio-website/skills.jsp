<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Skills</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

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

<section class="section">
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
        </div>

        <%
            }
        %>
    </div>
</section>

</body>
</html>