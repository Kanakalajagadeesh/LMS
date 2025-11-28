package com.brollyacademy.lms.DaoLayers;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.brollyacademy.lms.Entities.RefreshToken;
import com.brollyacademy.lms.Entities.Users;

@Repository
public interface RefreshTokenDao extends JpaRepository<RefreshToken, Integer>{

	Optional<RefreshToken> findByToken(String oldRefreshToken);

	RefreshToken findByUser(Users user);

}
