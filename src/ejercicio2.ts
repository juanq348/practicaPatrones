interface Equipo {
    detalles() : string;
}

class Notebook implements Equipo {
    constructor(private nombre : string, private ram : string, private procesador : string){
        this.nombre = nombre;
        this.ram = ram;
        this.procesador = procesador;
    }

    detalles(): string {
        return `Tipo: Notebook, Nombre: ${this.nombre}, RAM:${this.ram}, Procesador: ${this.procesador}`
    }
}

class Desktop implements Equipo {
    constructor(private nombre : string, private ram : string, private procesador : string){
        this.nombre = nombre;
        this.ram = ram;
        this.procesador = procesador;
    }

    detalles(): string {
        return `Tipo: Desktop, Nombre: ${this.nombre}, RAM:${this.ram}, Procesador: ${this.procesador}`
    }
}

class Servidor implements Equipo {
    constructor(private nombre : string, private ram : string, private procesador : string){
        this.nombre = nombre;
        this.ram = ram;
        this.procesador = procesador;
    }

    detalles(): string {
        return `Tipo: Servidor, Nombre: ${this.nombre}, RAM:${this.ram}, Procesador: ${this.procesador}`
    }
}

export class EquipoFactory{
    public crearEquipo(tipo : string, nombre : string, ram : string, procesador : string) : Equipo{
        if(tipo === "Notebook"){
            return new Notebook(nombre, ram, procesador);
        }
        else if(tipo === "Desktop"){
            return new Desktop(nombre, ram, procesador);
        }
        else if(tipo === "Servidor"){
            return new Servidor(nombre, ram, procesador);
        }
        throw new Error("El tipo de equipo no existe");
    }
}