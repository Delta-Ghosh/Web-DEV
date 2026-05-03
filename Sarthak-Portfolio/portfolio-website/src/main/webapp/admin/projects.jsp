<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>
<%@ page import="javax.servlet.http.*,javax.servlet.*" %>

<%
    String user = (String) session.getAttribute("user");
    String role = (String) session.getAttribute("role");

    if (user == null || role == null || !"admin".equalsIgnoreCase(role)) {
        response.sendRedirect("../login.jsp");
        return;
    }
%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Manage Projects</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>

<div id="pageTransition">
    <h1>RONIN</h1>
    <p>LOADING NEXT PAGE...</p>
</div>

<nav>
    <h2>Manage Projects</h2>
    <ul>
        <li><a href="../dashboard.jsp">Dashboard</a></li>
        <li><a href="../index.jsp">View Website</a></li>
        <li><a href="addProject.jsp">Add Project</a></li>
        <li><a href="skills.jsp">Manage Skills</a></li>
        <li><a href="../LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section show">
    <h1>Projects List</h1>

    <div class="hero-buttons">
        <a href="addProject.jsp" class="btn">Add New Project</a>
    </div>

    <table border="1" width="90%" align="center" cellpadding="10">
        <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Technology</th>
            <th>Description</th>
            <th>Action</th>
        </tr>

        <%
            try {
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement("SELECT * FROM projects ORDER BY id DESC");
                ResultSet rs = ps.executeQuery();

                while (rs.next()) {
        %>

        <tr>
            <td><%= rs.getInt("id") %></td>
            <td><%= rs.getString("title") %></td>
            <td><%= rs.getString("technology") %></td>
            <td><%= rs.getString("description") %></td>
            <td>
                <a href="editProject.jsp?id=<%= rs.getInt("id") %>">Edit</a>
                |
                <a href="../DeleteProjectServlet?id=<%= rs.getInt("id") %>"
                   onclick="return confirm('Are you sure you want to delete this project?');">
                   Delete
                </a>
            </td>
        </tr>

        <%
                }
            } catch (Exception e) {
                e.printStackTrace();
        %>
            <tr>
                <td colspan="5" style="color:red; text-align:center;">Unable to load projects.</td>
            </tr>
        <%
            }
        %>
    </table>
</section>

<script src="../js/script.js"></script>
</body>
</html>