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
    <title>Manage Skills</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>

<div id="pageTransition">
    <h1>RONIN</h1>
    <p>LOADING NEXT PAGE...</p>
</div>

<nav>
    <h2>Manage Skills</h2>
    <ul>
        <li><a href="../dashboard.jsp">Dashboard</a></li>
        <li><a href="../index.jsp">View Website</a></li>
        <li><a href="projects.jsp">Manage Projects</a></li>
        <li><a href="addSkill.jsp">Add Skill</a></li>
        <li><a href="../LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section show">
    <h1>Skills List</h1>

    <div class="hero-buttons">
        <a href="addSkill.jsp" class="btn">Add New Skill</a>
    </div>

    <table border="1" width="80%" align="center" cellpadding="10">
        <tr>
            <th>ID</th>
            <th>Skill Name</th>
            <th>Level</th>
            <th>Action</th>
        </tr>

        <%
            try {
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement("SELECT * FROM skills ORDER BY id DESC");
                ResultSet rs = ps.executeQuery();

                while (rs.next()) {
        %>

        <tr>
            <td><%= rs.getInt("id") %></td>
            <td><%= rs.getString("skill_name") %></td>
            <td><%= rs.getString("level") %></td>
            <td>
                <a href="editSkill.jsp?id=<%= rs.getInt("id") %>">Edit</a>
                |
                <a href="../DeleteSkillServlet?id=<%= rs.getInt("id") %>"
                   onclick="return confirm('Are you sure you want to delete this skill?');">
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
                <td colspan="4" style="color:red; text-align:center;">Unable to load skills.</td>
            </tr>
        <%
            }
        %>
    </table>
</section>

<script src="../js/script.js"></script>
</body>
</html>