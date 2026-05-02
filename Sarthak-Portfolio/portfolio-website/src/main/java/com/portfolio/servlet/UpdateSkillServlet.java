package com.portfolio.servlet;

import com.portfolio.db.DBConnection;
import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;

@WebServlet("/UpdateSkillServlet")
public class UpdateSkillServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
                HttpSession session = request.getSession(false);

                if (session == null || !"admin".equals(session.getAttribute("role"))) {
                    response.sendRedirect("login.jsp");
                    return;
                }

        int id = Integer.parseInt(request.getParameter("id"));
        String skillName = request.getParameter("skill_name");
        String level = request.getParameter("level");

        try {
            Connection con = DBConnection.getConnection();

            String sql = "UPDATE skills SET skill_name=?, level=? WHERE id=?";
            PreparedStatement ps = con.prepareStatement(sql);

            ps.setString(1, skillName);
            ps.setString(2, level);
            ps.setInt(3, id);

            ps.executeUpdate();

            response.sendRedirect("admin/skills.jsp");

        } catch (Exception e) {
            e.printStackTrace();
            response.sendRedirect("admin/skills.jsp");
        }
    }
}