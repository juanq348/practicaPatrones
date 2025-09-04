interface Item{
    nombre: string,
    tipo: string,
    estado: string
}

export class InventarioViejo{
    items : Item[] = [];
    public agregarItem(nombre: string, tipo:string, estado:string){
        const inventario = {nombre, tipo, estado};
        this.items.push(inventario);
    }
}

export class AdaptadorInventario{
    private inventarioViejo : InventarioViejo; 

    constructor(inventarioViejo : InventarioViejo){
        this.inventarioViejo = inventarioViejo;
    }

    public agregarEquipo(nombre : string, tipo : string, estado : string){
        this.inventarioViejo.agregarItem(nombre, tipo, estado);
    }

    public listarEquipo() : Item[]{
        return this.inventarioViejo.items;
    }
}