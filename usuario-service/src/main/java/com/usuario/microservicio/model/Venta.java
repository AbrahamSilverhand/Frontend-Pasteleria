package com.usuario.microservicio.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
public class Venta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long idUsuario;   // viene desde UsuarioService

    private Double total;

    private LocalDateTime fecha = LocalDateTime.now();

    @OneToMany(cascade = CascadeType.ALL)
    private List<DetalleVenta> detalles;
}
