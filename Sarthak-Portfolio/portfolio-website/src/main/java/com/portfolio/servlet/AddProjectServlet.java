package com.portfolio.servlet;

import com.portfolio.db.DBConnection;
import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet("/AddProjectServlet")
public class AddProjectServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        // 🔴 ADMIN CHECK
        HttpSession session = request.getSession(false);
        if (session == null || !"admin".equalsIgnoreCase((String) session.getAttribute("role"))) {
            response.sendRedirect("login.jsp");
            return;
        }

        String title = request.getParameter("title");
        String technology = request.getParameter("technology");
        String description = request.getParameter("description");

        // 🔴 VALIDATION
        if (title == null || technology == null || description == null ||
            title.trim().isEmpty() || technology.trim().isEmpty() || description.trim().isEmpty()) {

            response.sendRedirect("admin/addProject.jsp?error=empty");
            return;
        }

        try (Connection con = DBConnection.getConnection()) {

            String sql = "INSERT INTO projects(title, technology, description) VALUES (?, ?, ?)";
            PreparedStatement ps = con.prepareStatement(sql);

            ps.setString(1, title.trim());
            ps.setString(2, technology.trim());
            ps.setString(3, description.trim());

            ps.executeUpdate();

            response.sendRedirect("admin/projects.jsp?success=added");

        } catch (Exception e) {
            e.printStackTrace();
            response.sendRedirect("admin/addProject.jsp?error=server");
        }
    }
}