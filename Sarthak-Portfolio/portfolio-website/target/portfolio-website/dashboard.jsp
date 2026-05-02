<%@ page import="javax.servlet.http.*,javax.servlet.*" %>
<%
    String user = (String) session.getAttribute("user");

    if (user == null) {
        response.sendRedirect("login.jsp");
    }
%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Dashboard</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div id="pageTransition">
    <h1>RONIN</h1>
    <p>LOADING NEXT PAGE...</p>
</div>

<nav>
    <h2>Dashboard</h2>
    <ul>
        <li><a href="index.jsp">Home</a></li>
        <li><a href="LogoutServlet">Logout</a></li>
    </ul>
</nav>
<section class="section show">
<section class="section">
    <h1>Welcome <%= user %></h1>
    <p>You are successfully logged in.</p>
</section>

</body>
</html>