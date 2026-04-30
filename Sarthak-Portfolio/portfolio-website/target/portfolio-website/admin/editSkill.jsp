<%@ page import="java.sql.*" %>
<%@ page import="com.portfolio.db.DBConnection" %>

<%
    String user = (String) session.getAttribute("user");
    if (user == null) {
        response.sendRedirect("../login.jsp");
    }

    int id = Integer.parseInt(request.getParameter("id"));

    Connection con = DBConnection.getConnection();
    PreparedStatement ps = con.prepareStatement("SELECT * FROM skills WHERE id=?");
    ps.setInt(1, id);
    ResultSet rs = ps.executeQuery();

    String skillName = "";
    String level = "";

    if (rs.next()) {
        skillName = rs.getString("skill_name");
        level = rs.getString("level");
    }
%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Edit Skill</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>

<nav>
    <h2>Edit Skill</h2>
    <ul>
        <li><a href="../dashboard.jsp">Dashboard</a></li>
        <li><a href="skills.jsp">Skills</a></li>
        <li><a href="../LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section">
    <h1>Edit Skill</h1>

    <form action="../UpdateSkillServlet" method="post">
        <input type="hidden" name="id" value="<%= id %>">
        <input type="text" name="skill_name" value="<%= skillName %>" required>
        <input type="text" name="level" value="<%= level %>" required>
        <button type="submit">Update Skill</button>
    </form>
</section>

</body>
</html>