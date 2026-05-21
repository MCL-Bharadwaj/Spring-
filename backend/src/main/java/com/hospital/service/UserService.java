package com.hospital.service;

import com.hospital.entity.AppUser;
import com.hospital.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public Optional<AppUser> findByUserId(String userId) {
        return userRepository.findByUserId(userId);
    }
}
