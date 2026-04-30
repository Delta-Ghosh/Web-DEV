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
    <title>Add Skill</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>

<nav>
    <h2>Add Skill</h2>
    <ul>
        <li><a href="../dashboard.jsp">Dashboard</a></li>
        <li><a href="skills.jsp">Skills</a></li>
        <li><a href="../LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section">
    <h1>Add New Skill</h1>

    <form action="../AddSkillServlet" method="post">
        <input type="text" name="skill_name" placeholder="Skill Name" required>
        <input type="text" name="level" placeholder="Level e.g. Beginner / Intermediate / Advanced" required>
        <button type="submit">Add Skill</button>
    </form>
</section>

</body>
</html>