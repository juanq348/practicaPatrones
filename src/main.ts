import { Inventario } from "./ejercicio1";
import { EquipoFactory } from "./ejercicio2";
import { Equipo, Soporte } from "./ejercicio3";
import { InventarioViejo, AdaptadorInventario } from "./ejercicio4";

//EJERCICIO 1
console.log("EJERCICIO 1: Singleton")
const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo("Notebook HP", "Portátil", "disponible");
console.log(inventario.listarEquipo());

//EJERCICIO 2
console.log("------------------------------------------------------------")
console.log("\nEJERCICIO 2: Factory Method")
const equipo = new EquipoFactory();
const equipo1 = equipo.crearEquipo('Notebook', "Dell XPS", "16GB", "I7");
console.log(equipo1.detalles());

const equipo2 = equipo.crearEquipo('Desktop', "Hp", "32GB", "Ryzen 7 5700G");
console.log(equipo2.detalles());

const equipo3 = equipo.crearEquipo('Servidor', "IBM Power", "64GB", "Xeon")
console.log(equipo3.detalles());

//EJERCICIO 3 
console.log("------------------------------------------------------------")
console.log("\nEJERCICIO 3: Observer")
const soporte = new Soporte();
const equipoSoporte = new Equipo("Notebook HP", "Portátil", "disponible");
equipoSoporte.agregarObservadores(soporte);
equipoSoporte.cambiarEstado("en reparación");

//EJERCICIO 4
console.log("------------------------------------------------------------")
console.log("\nEJERCICIO 4: Adaptador")
const inventarioViejo = new InventarioViejo();
const adaptador = new AdaptadorInventario(inventarioViejo);
adaptador.agregarEquipo("Servidor Dell", "Servidor", "disponible");
console.log(adaptador.listarEquipo());