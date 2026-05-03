<%@ page import="javax.servlet.http.*,javax.servlet.*" %>
<%
    String error = request.getParameter("error");
    String success = request.getParameter("success");

    String user = (String) session.getAttribute("user");
    if (user != null) {
        response.sendRedirect("index.jsp");
        return;
    }
%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Login</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div id="pageTransition">
    <h1>RONIN</h1>
    <p>LOADING NEXT PAGE...</p>
</div>

<nav>
    <h2>Sarthak Portfolio</h2>
    <ul>
        <li><a href="index.jsp">Home</a></li>
        <li><a href="login.jsp">Login</a></li>
        <li><a href="register.jsp">Register</a></li>
    </ul>
</nav>

<section class="section show">
    <h1>Login</h1>

    <!-- 🔴 SUCCESS MESSAGE -->
    <% if ("registered".equals(success)) { %>
        <p style="color: lightgreen;">Registration successful! Please login.</p>
    <% } %>

    <!-- 🔴 ERROR MESSAGE -->
    <% if ("invalid".equals(error)) { %>
        <p style="color: red;">Invalid email or password</p>
    <% } else if ("server".equals(error)) { %>
        <p style="color: red;">Server error. Try again.</p>
    <% } %>

    <form action="LoginServlet" method="post">
        <input type="email" name="email" placeholder="Enter email" required>
        <input type="password" name="password" placeholder="Enter password" required>
        <button type="submit">Login</button>
    </form>
</section>

<script src="js/script.js"></script>
</body>
</html>