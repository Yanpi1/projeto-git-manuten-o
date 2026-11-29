package com.senac.estoque;

import com.senac.estoque.model.Produto;
import com.senac.estoque.repository.ProdutoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProdutoRepository repository;

    public DataSeeder(ProdutoRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;

        repository.save(new Produto(null, "Mouse Gamer RGB", "Periféricos", 24, new BigDecimal("89.90"), null));
        repository.save(new Produto(null, "Teclado Mecânico", "Periféricos", 12, new BigDecimal("249.90"), null));
        repository.save(new Produto(null, "Monitor 24\" Full HD", "Monitores", 8, new BigDecimal("799.00"), null));
        repository.save(new Produto(null, "Cabo HDMI 2m", "Acessórios", 50, new BigDecimal("29.90"), null));
        repository.save(new Produto(null, "Headset com Microfone", "Periféricos", 15, new BigDecimal("159.90"), null));
        repository.save(new Produto(null, "SSD 480GB", "Armazenamento", 20, new BigDecimal("219.90"), null));
        repository.save(new Produto(null, "Memória RAM 8GB DDR4", "Componentes", 30, new BigDecimal("189.90"), null));
        repository.save(new Produto(null, "Webcam Full HD", "Periféricos", 10, new BigDecimal("129.90"), null));
    }
}
