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
    <title>Manage Projects</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>

<nav>
    <h2>Manage Projects</h2>
    <ul>
        <li><a href="../dashboard.jsp">Dashboard</a></li>
        <li><a href="addProject.jsp">Add Project</a></li>
        <li><a href="../LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section">
    <h1>Projects List</h1>

    <table border="1" width="90%" align="center" cellpadding="10">
        <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Technology</th>
            <th>Description</th>
            <th>Action</th>
        </tr>

        <%
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement("SELECT * FROM projects");
            ResultSet rs = ps.executeQuery();

            while (rs.next()) {
        %>

        <tr>
            <td><%= rs.getInt("id") %></td>
            <td><%= rs.getString("title") %></td>
            <td><%= rs.getString("technology") %></td>
            <td><%= rs.getString("description") %></td>
            <td>
                <a href="editProject.jsp?id=<%= rs.getInt("id") %>">Edit</a> |
                <a href="../DeleteProjectServlet?id=<%= rs.getInt("id") %>">Delete</a>
            </td>
        </tr>

        <%
            }
        %>
    </table>
</section>

</body>
</html>