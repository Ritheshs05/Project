package demo.demo.Controller;

import demo.demo.Model.Fruits;
import demo.demo.Service.Fruitsservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/fruits")
public class Fruitscontroller {

    @Autowired
    private Fruitsservice fruitsservice;


    @GetMapping("/all")
    public List<Fruits> getAllFruits() {
        return fruitsservice.getAllFruits();
    }
}

