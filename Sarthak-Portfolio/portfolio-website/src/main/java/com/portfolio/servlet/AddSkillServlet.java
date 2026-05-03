package com.portfolio.servlet;

import com.portfolio.db.DBConnection;
import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet("/AddSkillServlet")
public class AddSkillServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        // 🔴 ADMIN CHECK
        HttpSession session = request.getSession(false);
        if (session == null || !"admin".equalsIgnoreCase((String) session.getAttribute("role"))) {
            response.sendRedirect("login.jsp");
            return;
        }

        String skillName = request.getParameter("skill_name");
        String level = request.getParameter("level");

        // 🔴 VALIDATION
        if (skillName == null || level == null ||
            skillName.trim().isEmpty() || level.trim().isEmpty()) {

            response.sendRedirect("admin/addSkill.jsp?error=empty");
            return;
        }

        try (Connection con = DBConnection.getConnection()) {

            String sql = "INSERT INTO skills(skill_name, level) VALUES (?, ?)";
            PreparedStatement ps = con.prepareStatement(sql);

            ps.setString(1, skillName.trim());
            ps.setString(2, level.trim());

            ps.executeUpdate();

            response.sendRedirect("admin/skills.jsp?success=added");

        } catch (Exception e) {
            e.printStackTrace();
            response.sendRedirect("admin/addSkill.jsp?error=server");
        }
    }
}