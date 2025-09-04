type Estado = "disponible" | "en reparación";

interface Equipo {
    nombre : string;
    tipo : string;
    estado : Estado;
}

export class Inventario {
    private static instancia : Inventario;
    private equipos : Equipo[] = [];

    private constructor(){}

    public static obtenerInstancia() : Inventario {
        if(!Inventario.instancia){
            Inventario.instancia = new Inventario();
        }
        return Inventario.instancia;
    }

    public agregarEquipo(nombre:string, tipo:string, estado:Estado): void{
        const equipo : Equipo = { nombre, tipo, estado };
        this.equipos.push(equipo);
    }

    public listarEquipo() : Equipo[]{
        return this.equipos;
    }
}