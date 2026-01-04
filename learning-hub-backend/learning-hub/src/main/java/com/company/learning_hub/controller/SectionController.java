package com.company.learning_hub.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.company.learning_hub.model.Section;
import com.company.learning_hub.repository.SectionRepository;

@RestController
@RequestMapping("/api/sections")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"})
public class SectionController {
    
    @Autowired
    private SectionRepository sectionRepository;
    
    @GetMapping
    public ResponseEntity<List<Section>> getAllSections() {
        List<Section> sections = sectionRepository.findByOrderByOrderIndexAsc();
        return ResponseEntity.ok(sections);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Section> getSectionById(@PathVariable Long id) {
        Optional<Section> section = sectionRepository.findById(id);
        return section.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }
}