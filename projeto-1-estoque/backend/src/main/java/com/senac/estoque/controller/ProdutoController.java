package com.senac.estoque.controller;

import com.senac.estoque.model.Produto;
import com.senac.estoque.repository.ProdutoRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {

    private final ProdutoRepository repository;

    public ProdutoController(ProdutoRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Produto> listar() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    @GetMapping("/{id}")
    public Produto buscar(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado"));
    }

    @PostMapping
    public Produto criar(@RequestBody Produto produto) {
        return repository.save(produto);
    }

    @PutMapping("/{id}")
    public Produto atualizar(@PathVariable Long id, @RequestBody Produto dados) {
        Produto produto = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado"));
        produto.setNome(dados.getNome());
        produto.setCategoria(dados.getCategoria());
        produto.setQuantidade(dados.getQuantidade());
        produto.setPreco(dados.getPreco());
        return repository.save(produto);
    }

    // Dá baixa no estoque (retira unidades)
    @PatchMapping("/{id}/baixar")
    public ResponseEntity<Produto> baixarEstoque(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        Produto produto = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado"));
        int quantidadeRetirar = body.getOrDefault("quantidade", 0);

        if (quantidadeRetirar <= 0) {
            return ResponseEntity.badRequest().build();
        }

        if (quantidadeRetirar >= produto.getQuantidade()) {
            repository.delete(produto);
            return ResponseEntity.noContent().build();
        }

        produto.setQuantidade(produto.getQuantidade() - quantidadeRetirar);
        return ResponseEntity.ok(repository.save(produto));
    }

    // Remover produto
    @DeleteMapping("/{id}")
    public void remover(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
