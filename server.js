import express from 'express';
import fs from 'fs';

const app = express();
const PORT = 3000;
app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile("index.html", { root: "." });
});

app.get("/canciones", (req, res) => {
    try {
        const canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf-8"));
        res.json(canciones);
    } catch (error) {
        console.log("Error", error);
        res.status(500).send({ error: "Se ha producido un error" });
    }
});

app.post("/canciones", (req, res) => {
    try {
        const canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf-8"));
        const nuevaCancion = req.body;
        const ultimoId = canciones.length ? canciones[canciones.length - 1].id : 0;
        nuevaCancion.id = ultimoId + 1;
        canciones.push(nuevaCancion);

        fs.writeFileSync("repertorio.json", JSON.stringify(canciones, null, 2), "utf-8");
        res.status(201).send({ message: "Canción añadida correctamente." });

    } catch (error) {
        console.log("Error", error);
        res.status(500).send({ error: "Se ha producido un error" });
    }
}
);

app.put("/canciones/:id", (req, res) => {
    try {
      const idS = String(req.params.id).trim();
      const idN = Number(idS);
      if (Number.isNaN(idN)) return res.status(400).send("ID inválido");
  
      const canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf-8"));
      const i = canciones.findIndex(c => Number(c.id) === idN);
      if (i === -1) return res.status(404).send("Canción no encontrada");
  
      const data = req.body; 
      canciones[i] = { ...canciones[i], ...data, id: idN };
  
      fs.writeFileSync("repertorio.json", JSON.stringify(canciones, null, 2), "utf-8");
      res.send("Canción actualizada con éxito");
    } catch (error) {
      console.log("Error al actualizar:", error);
      res.status(500).send("Error al actualizar la canción");
    }
  });
  

app.delete("/canciones/:id", (req, res) => {
    try {
      const idS = String(req.params.id).trim();
      const idN = Number(idS);
      if (Number.isNaN(idN)) {
        return res.status(400).send("ID inválido");
      }

      const canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf-8"));
  
      const index = canciones.findIndex(c => Number(c.id) === idN);
      if (index === -1) {
        return res.status(404).send("Canción no encontrada");
      }
  
      canciones.splice(index, 1);
      fs.writeFileSync("repertorio.json", JSON.stringify(canciones, null, 2), "utf-8");
  
      res.send("Canción eliminada correctamente.");
    } catch (error) {
      console.log("Error al eliminar:", error);
      res.status(500).send("Error al eliminar la canción");
    }
  });
  
  

app.listen(PORT, () => {
    console.log(`Servidor encendido en http://localhost:${PORT}`);
});