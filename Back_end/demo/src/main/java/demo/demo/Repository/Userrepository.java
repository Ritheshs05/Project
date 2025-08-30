package demo.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import demo.demo.Model.User;

public interface Userrepository extends JpaRepository<User, Integer> {
    
}

