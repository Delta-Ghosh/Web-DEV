<%@ page import="javax.servlet.http.*,javax.servlet.*" %>
<%
    String user = (String) session.getAttribute("user");
    String username = (String) session.getAttribute("username");
    String role = (String) session.getAttribute("role");

    if (user == null || role == null || !"admin".equalsIgnoreCase(role)) {
        response.sendRedirect("login.jsp");
        return;
    }
%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div id="pageTransition">
    <h1>RONIN</h1>
    <p>LOADING NEXT PAGE...</p>
</div>

<nav>
    <h2>Admin Panel</h2>
    <ul>
        <li><a href="index.jsp">View Website</a></li>
        <li><a href="admin/projects.jsp">Manage Projects</a></li>
        <li><a href="admin/skills.jsp">Manage Skills</a></li>
        <li><a href="LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section show">
    <h1>Welcome Admin <%= username != null ? username : user %></h1>
    <p>You are logged in as <strong><%= role %></strong>.</p>

    <div class="hero-buttons">
        <a href="admin/projects.jsp" class="btn">Manage Projects</a>
        <a href="admin/skills.jsp" class="btn-outline">Manage Skills</a>
    </div>
</section>

<script src="js/script.js"></script>
</body>
</html>