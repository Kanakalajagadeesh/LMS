package com.brollyacademy.lms.DaoLayers;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.brollyacademy.lms.Entities.Batch;

@Repository
public interface BatchDao extends JpaRepository<Batch, Integer>{

}
