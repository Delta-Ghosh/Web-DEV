<%
    String role = (String) session.getAttribute("role");

    if (role == null || !role.equals("admin")) {
        response.sendRedirect("../login.jsp");
    }
%>
<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>

<%
    String user = (String) session.getAttribute("user");
    if (user == null) {
        response.sendRedirect("../login.jsp");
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

<nav>
    <h2>Manage Skills</h2>
    <ul>
        <li><a href="../dashboard.jsp">Dashboard</a></li>
        <li><a href="addSkill.jsp">Add Skill</a></li>
        <li><a href="../LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section">
    <h1>Skills List</h1>

    <table border="1" width="80%" align="center" cellpadding="10">
        <tr>
            <th>ID</th>
            <th>Skill Name</th>
            <th>Level</th>
            <th>Action</th>
        </tr>

        <%
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement("SELECT * FROM skills");
            ResultSet rs = ps.executeQuery();

            while (rs.next()) {
        %>

        <tr>
            <td><%= rs.getInt("id") %></td>
            <td><%= rs.getString("skill_name") %></td>
            <td><%= rs.getString("level") %></td>
            <td>
                <a href="editSkill.jsp?id=<%= rs.getInt("id") %>">Edit</a> |
                <a href="../DeleteSkillServlet?id=<%= rs.getInt("id") %>">Delete</a>
            </td>
        </tr>

        <%
            }
        %>
    </table>
</section>

</body>
</html>