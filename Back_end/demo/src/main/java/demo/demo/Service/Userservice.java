package demo.demo.Service;

import demo.demo.Model.User;
import demo.demo.Repository.Userrepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class Userservice {

    @Autowired
    private Userrepository userRepository;

    public User saveUser(User user) {
        return userRepository.save(user);
    }
}

