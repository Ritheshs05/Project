package demo.demo.Service;

import demo.demo.Model.Fruits;
import demo.demo.Repository.Fruitsrepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class Fruitsservice {

    @Autowired
    private Fruitsrepository fruitsrepository;

    public List<Fruits> getAllFruits() {
        return fruitsrepository.findAll();
    }
}
