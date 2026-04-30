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
    <title>Add Project</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>

<nav>
    <h2>Add Project</h2>
    <ul>
        <li><a href="../dashboard.jsp">Dashboard</a></li>
        <li><a href="projects.jsp">Projects</a></li>
        <li><a href="../LogoutServlet">Logout</a></li>
    </ul>
</nav>

<section class="section">
    <h1>Add New Project</h1>

    <form action="../AddProjectServlet" method="post">
        <input type="text" name="title" placeholder="Project Title" required>
        <input type="text" name="technology" placeholder="Technology Used" required>
        <textarea name="description" placeholder="Project Description" required></textarea>
        <button type="submit">Add Project</button>
    </form>
</section>

</body>
</html>