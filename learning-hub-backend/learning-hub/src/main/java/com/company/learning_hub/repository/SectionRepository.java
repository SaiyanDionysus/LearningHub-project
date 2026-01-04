package com.company.learning_hub.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.company.learning_hub.model.Section;

@Repository
public interface SectionRepository extends JpaRepository<Section, Long> {
    List<Section> findByOrderByOrderIndexAsc();
}
