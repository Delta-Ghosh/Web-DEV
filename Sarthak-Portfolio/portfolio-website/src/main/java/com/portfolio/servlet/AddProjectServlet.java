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

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String title = request.getParameter("title");
        String technology = request.getParameter("technology");
        String description = request.getParameter("description");

        try {
            Connection con = DBConnection.getConnection();

            String sql = "INSERT INTO projects(title, technology, description) VALUES (?, ?, ?)";
            PreparedStatement ps = con.prepareStatement(sql);

            ps.setString(1, title);
            ps.setString(2, technology);
            ps.setString(3, description);

            ps.executeUpdate();

            response.sendRedirect("admin/projects.jsp");

        } catch (Exception e) {
            e.printStackTrace();
            response.sendRedirect("admin/addProject.jsp");
        }
    }
}