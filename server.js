const express = require("express");
const db = require("./db.js");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// --- 1. OBTENER (Ver todo en la terminal) ---
app.get("/", (req, res) => {
    const animales = db.prepare("SELECT * FROM ANIMALES").all();
    // Esto imprime una tabla prolija en tu terminal negra
    console.log("\n--- CONSULTA DE ANIMALES ---");
    console.table(animales); 
    res.send(animales); });
// --- 2. AGREGAR ---
app.get("/agregar/:nombre", (req, res) => {
    const nombre = req.params.nombre;
    db.prepare("INSERT INTO ANIMALES (nombre) VALUES (?)").run(nombre);
    // Log para confirmar la acción en la terminal
    console.log(`\n[EVENTO]: Se ha agregado un nuevo animal -> ${nombre}`);
    res.send(`Animal '${nombre}' guardado. Revisá tu terminal.`);})
// --- 3. MODIFICAR ---
app.get("/modificar/:id/:nuevoNombre", (req, res) => {
    const { id, nuevoNombre } = req.params;
    db.prepare("UPDATE ANIMALES SET nombre = ? WHERE id = ?").run(nuevoNombre, id);
    console.log(`\n[MODIFICACIÓN]: El ID ${id} ahora es ${nuevoNombre}`);
    res.send(`ID ${id} modificado correctamente.`);});
// --- 4. ELIMINAR ---
app.get("/eliminar/:id", (req, res) => {
    const id = req.params.id;
    db.prepare("DELETE FROM ANIMALES WHERE id = ?").run(id);
    console.log(`\n[ELIMINACIÓN]: Se borró el registro con ID ${id}`);
    res.send(`ID ${id} eliminado de la base de datos.`);});
    
app.listen(3000, () => {
    console.log("\n========================================");
    console.log("SERVIDOR ACTIVO: http://localhost:3000");
    console.log("========================================\n");});
const path = require("path");
app.get("/home", (req, res) => {
    res.sendFile(path.join(__dirname, "cliente.html"));
});