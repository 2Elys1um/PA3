CREATE TABLE tareas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion TEXT,
    prioridad VARCHAR(20) CHECK (prioridad IN ('Baja', 'Media', 'Alta')) DEFAULT 'Media',
    estado VARCHAR(20) CHECK (estado IN ('Pendiente', 'En Progreso', 'Completada')) DEFAULT 'Pendiente',
    usuario_asignado VARCHAR(100) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);