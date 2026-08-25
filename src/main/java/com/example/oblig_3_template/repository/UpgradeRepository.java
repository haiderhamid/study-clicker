package com.example.oblig_3_template.repository;

import com.example.oblig_3_template.model.Upgrade;

import org.springframework.jdbc.core.JdbcTemplate;

import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class UpgradeRepository {

    private final JdbcTemplate jdbcTemplate;

    public UpgradeRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

   public List<Upgrade> findAll() {
    String sql = "SELECT * FROM upgrade ORDER BY cost";
    List<Upgrade> result = jdbcTemplate.query(sql, (rs, rowNum) -> {
        Upgrade u = new Upgrade();
        u.setId(rs.getInt("id"));
        u.setName(rs.getString("name"));
        u.setCost(rs.getInt("cost"));
        u.setTitle(rs.getString("title"));
        u.setCpsMulti(rs.getDouble("cps_multi"));
        u.setClickMulti(rs.getDouble("click_multi"));
        return u;
    });
    System.out.println("Hentet " + result.size() + " upgrades");
    return result;
}


    
    public void save(Upgrade upgrade) {
        String sql = "INSERT INTO upgrade (name, cost, title, cps_multi, click_multi) VALUES (?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql, upgrade.getName(), upgrade.getCost(), upgrade.getTitle(), upgrade.getCpsMulti(), upgrade.getClickMulti());
    }

    public void update(int id, Upgrade upgrade) {
        String sql = "UPDATE upgrade SET name=?, cost=?, title=?, cps_multi=?, click_multi=? WHERE id=?";
        jdbcTemplate.update(sql, upgrade.getName(), upgrade.getCost(), upgrade.getTitle(), upgrade.getCpsMulti(), upgrade.getClickMulti(), id);
    }

    public void deleteById(int id) {
        String sql = "DELETE FROM upgrade WHERE id=?";
        jdbcTemplate.update(sql, id);
    }
}
