/**
 * App.tsx - Bloque 13: monta los dos ejercicios
 */
import motosDatos from "./datos/motos.json";
import type { Libro, Moto, Pelicula } from "./tipos";
import { Fila } from "./ej1";
import { GestorMotos } from "./ej2";

const motos: Moto[] = motosDatos.motos;

export default function App() {
  return (
    <main>
      <GestorMotos iniciales={motos} />
    </main>
  );
}
