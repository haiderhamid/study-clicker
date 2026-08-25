package com.example.oblig_3_template.controller;

import com.example.oblig_3_template.model.Upgrade;
import com.example.oblig_3_template.repository.UpgradeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/upgrades")
public class UpgradeController {

    private final UpgradeRepository upgradeRepository;

    public UpgradeController(UpgradeRepository upgradeRepository) {
        this.upgradeRepository = upgradeRepository;
    }

    @GetMapping
    public List<Upgrade> getAll() {
        return upgradeRepository.findAll();
    }

    @PostMapping
    public void create(@RequestBody Upgrade upgrade) {
        upgradeRepository.save(upgrade);
    }

    @PutMapping("/{id}")
    public void update(@PathVariable int id, @RequestBody Upgrade upgrade) {
        upgradeRepository.update(id, upgrade);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        upgradeRepository.deleteById(id);
    }
}
