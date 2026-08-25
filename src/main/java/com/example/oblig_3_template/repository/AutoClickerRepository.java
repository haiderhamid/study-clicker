package com.example.oblig_3_template.repository;

import com.example.oblig_3_template.model.AutoClicker;

import org.springframework.jdbc.core.JdbcTemplate;

import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class AutoClickerRepository {

    private final JdbcTemplate jdbcTemplate;

    public AutoClickerRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<AutoClicker> findAll() {
    String sql = "SELECT * FROM auto_clicker ORDER BY cost";
    List<AutoClicker> result = jdbcTemplate.query(sql, (rs, rowNum) -> {
        AutoClicker ac = new AutoClicker();
        ac.setId(rs.getInt("id"));
        ac.setName(rs.getString("name"));
        ac.setCost(rs.getInt("cost"));
        ac.setCps(rs.getInt("cps"));
        ac.setTitle(rs.getString("title"));
        return ac;
    });
    System.out.println("Hentet " + result.size() + " autoclickers");
    return result;
}

    public void save(AutoClicker autoClicker) {
        String sql = "INSERT INTO auto_clicker (name, cost, cps, title) VALUES (?, ?, ?, ?)";
        jdbcTemplate.update(sql, autoClicker.getName(), autoClicker.getCost(), autoClicker.getCps(), autoClicker.getTitle());
    }
    public void update(int id, AutoClicker autoClicker) {
        String sql = "UPDATE auto_clicker SET name=?, cost=?, cps=?, title=? WHERE id=?";
        jdbcTemplate.update(sql, autoClicker.getName(), autoClicker.getCost(), autoClicker.getCps(), autoClicker.getTitle(), id);
    }
    public void deleteById(int id) {
        String sql = "DELETE FROM auto_clicker WHERE id=?";
        jdbcTemplate.update(sql, id);
    }
}

