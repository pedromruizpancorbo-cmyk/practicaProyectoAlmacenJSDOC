export class Product{
    static contadorProducts = 1;
    id = 0;
    name = "";
    price = 0;
    units = 0;

    
    /**
     * Constructor de la clase Producto
     *
     * @constructor
     * @param {number} id - Id del producto
     * @param {string} name - Nombre del producto
     * @param {number} price - Precio del producto
     * @param {number} units - Unidades del producto
     */
    constructor(id, name, price, units){
        this.id = id;
        this.name = name;
        this.price = price;
        this.units = units;
    }


    
    /**
     * Modifica las unidades del producto con la cantidad pasada por parámetro
     *
     * @param {number} cant  - Cantidad que se desea sumar/restar a las unidades del producto
     * @returns {boolean} 
     */
    changeUnits(cant){

        if(this.units + cant < 0){
            return false;
        } else {
            this.units += cant;
            return true;
        }
    }

    /**
     * Calcula el importe total del producto multiplicando su precio por las unidades en stock
     *
     * @returns {number} - Importe total del producto
     */
    productImport(){
        return this.price * this.units;
    }

    /**
     * Devuelve un texto sobre el producto con su nombre, unidades, precio e importe total
     *
     * @returns {string} - Cadena con la información del producto
     */
    toString(){
        return this.name + " (" + this.units + "): " + this.price + " €/u => " + this.productImport().toFixed(2); 
    }

    
    /**
     * Obtiene el id del producto
     *
     * @readonly
     * @type {number}
     * @returns {number} - Id del producto
     */
    get getId(){
        return this.id;
    }

    /**
     * Obtiene el nombre del producto
     * 
     * @readonly
     * @type {string}
     * @returns {string} - Nombre del producto
     */
    get getName(){
        return this.name;
    }

    /**
     * Obtiene el precio del producto
     * 
     * @readonly
     * @type {number}
     * @returns {number} - Precio del producto
     */
    get getPrice(){
        return this.price;
    }

    /**
     * Obtiene las unidades del producto
     * 
     * @readonly
     * @type {number}
     * @returns {number} - Unidades del producto
     */
    get getUnits(){
        return this.units;
    }

    /**
     * Establece el id del producto
     * 
     * @param {number} id - Nuevo id del producto
     */
    set setId(id){
        this.id = id;
    }

    
    /**
     * Establece el nombre del producto
     * 
     * @param {string} name - Nuevo nombre del producto
     */
    set setName(name){
        this.name = name;
    }

    /**
     * Establece el precio unitario del producto
     * 
     * @param {number} price - Nuevo precio del producto
     */
    set setPrice(price){
        this.price = price;
    }

    /**
     * Establece las unidades en stock del producto
     * 
     * @param {number} units - Nueva cantidad de unidades
     */
    set setUnits(units){
        this.units = units;
    }

}


