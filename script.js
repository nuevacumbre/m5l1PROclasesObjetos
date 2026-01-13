"use strict";

// --- 1. Clase Alumno ---
class Alumno {
    constructor(nombre, rut, carrera, institucion) {
        this.nombre = nombre;
        this.rut = rut;
        this.carrera = carrera;
        this.institucion = institucion;
    }

    mostrarAtributos() {
        return `
            <b>Nombre:</b> ${this.nombre}<br>
            <b>RUT:</b> ${this.rut}<br>
            <b>Carrera:</b> ${this.carrera}<br>
            <b>Institución:</b> ${this.institucion}
        `;
    }
}

// --- 2. Clase BandaMusical ---
class BandaMusical {
    constructor(nombre, genero, integrantes, discos) {
        this.nombre = nombre;
        this.genero = genero;
        this.integrantes = integrantes;
        this.discos = discos; // Array de strings
    }

    mostrarAtributos() {
        return `
            <b>Banda:</b> ${this.nombre}<br>
            <b>Género:</b> ${this.genero}<br>
            <b>N° Integrantes:</b> ${this.integrantes}
        `;
    }

    listarDiscos() {
        return this.discos.length > 0 
            ? `<ul>${this.discos.map(d => `<li>${d}</li>`).join('')}</ul>`
            : "No hay discos registrados.";
    }
}

// --- 3. Clase Perro ---
class Perro {
    constructor(nombre, raza, edad, color) {
        this.nombre = nombre;
        this.raza = raza;
        this.edad = edad;
        this.color = color;
    }

    mostrarAtributos() {
        return `
            <b>Nombre:</b> ${this.nombre}<br>
            <b>Raza:</b> ${this.raza}<br>
            <b>Edad:</b> ${this.edad} años<br>
            <b>Color:</b> ${this.color}
        `;
    }

    ladrar() {
        Swal.fire({
            title: `¡${this.nombre} dice!`,
            text: "¡Guau! ¡Guau!",
            imageUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHpueW9oZ3RmcWp4eG92eXp4eHh4eHh4eHh4eHh4eHh4eHh4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7527pa7qs9kCG78A/giphy.gif',
            imageWidth: 200,
            confirmButtonText: 'Aceptar'
        });
    }
}

// --- Lógica de Interfaz ---
document.addEventListener('DOMContentLoaded', () => {

    // Evento Alumno
    document.getElementById('btnAlumno').addEventListener('click', () => {
        const nuevoAlumno = new Alumno("Juan Pérez", "12.345.678-9", "Ingeniería en Software", "IP Los Leones");
        document.getElementById('resAlumno').innerHTML = nuevoAlumno.mostrarAtributos();
    });

    // Evento Banda (Ejemplo con Los Prisioneros)
    document.getElementById('btnBanda').addEventListener('click', () => {
        const miBanda = new BandaMusical(
            "Los Prisioneros", 
            "Rock/Pop", 
            3, 
            ["La voz de los '80", "Pateando Piedras", "Corazones"]
        );
        
        document.getElementById('resBanda').innerHTML = `
            ${miBanda.mostrarAtributos()}
            <hr>
            <b>Discos:</b> ${miBanda.listarDiscos()}
        `;
    });

    // Evento Perro (Homenaje al perro Lipigas)
    document.getElementById('btnPerro').addEventListener('click', () => {
        const lipigas = new Perro("Spike (Lipigas)", "Quiltro Chileno", 14, "Café");
        document.getElementById('resPerro').innerHTML = lipigas.mostrarAtributos();
        lipigas.ladrar(); // Ejecuta el método ladrar
    });
});