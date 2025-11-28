package com.brollyacademy.lms.serviceLayers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.brollyacademy.lms.DaoLayers.UsersDAO;
import com.brollyacademy.lms.Entities.Users;
import com.brollyacademy.lms.principleClass.PrincipleUserDetails;

@Service
public class DatabaseUserService implements UserDetailsService{
	
	@Autowired
	private UsersDAO userDao;
	
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		Users user = userDao.findByEmail(username);
		return new PrincipleUserDetails(user);
	}
	
}
