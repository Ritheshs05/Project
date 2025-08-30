package demo.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import demo.demo.Model.Fruits;

public interface Fruitsrepository extends JpaRepository<Fruits, Integer> {

}
