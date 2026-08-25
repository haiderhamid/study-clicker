package com.example.oblig_3_template.controller;

import com.example.oblig_3_template.model.AutoClicker;
import com.example.oblig_3_template.repository.AutoClickerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/autoclickers")
public class AutoClickerController {

    private final AutoClickerRepository autoClickerRepository;
    public AutoClickerController(AutoClickerRepository autoClickerRepository) {
        this.autoClickerRepository = autoClickerRepository;
    }

    @GetMapping
    public List<AutoClicker> getAll() {
        return autoClickerRepository.findAll();
    }

    @PostMapping
    public void create(@RequestBody AutoClicker autoClicker) {
        autoClickerRepository.save(autoClicker);
    }

    @PutMapping("/{id}")
    public void update(@PathVariable int id, @RequestBody AutoClicker autoClicker) {
        autoClickerRepository.update(id, autoClicker);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        autoClickerRepository.deleteById(id);
    }
}
