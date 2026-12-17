import { Product } from "./product.js";

export class Store {
    static contadorStores = 0;
    static contadorProductos = 0;
    
    id = 0;
    products = [];

    /**
     * Constructor de la clase Store.
     */
    constructor() {
        this.id = Store.contadorStores +1;
    }

     /**
     * Obtiene el array de productos del almacén
     *
     * @readonly
     * @type {Product[]}
     */
    get getProducts(){
        return this.products;
    }

     /**
     * Establece un nuevo array de productos
     * 
     * @param {Product[]} products - Nuevo id del producto
     */
    set setProducts(products){
        this.products = products;
    }

    /**
     * Busca un producto en el almacén por su id
     *
     * @param {number} id - Id del producto a buscar
     * @returns {Product} - El producto encontrado, o undefined si no existe
     */
    findProduct(id) {
        return this.products.find(product => product.id == id);
    }

    /**
     * Crea un nuevo producto y lo añade al almacén
     *
     * @param {number} id - Id del producto.
     * @param {string} name - Nombre del producto
     * @param {number} price - Precio del producto
     * @param {number} units - Cantidad de unidades en stock
     * @returns {Product} - El nuevo objeto de producto creado
     */
    addProduct(id, name, price, units) {
        //se puede hacer con FindProduct()
        // if (this.products.some(product => product.id == id)) {
        //     return null;
        // } else {
        //     let newProduct = new Product(name, price);
        //     this.products.push(newProduct);
        //     return newProduct;
        // }
        let newProduct = new Product(id, name, price, units);
            this.products.push(newProduct);
            return newProduct;
    }


    /**
     * Elimina un producto del almacén según su id
     *
     * @param {number} id - Id del producto a eliminar
     * @returns {Product[]} Array que contiene el producto eliminado.
     */
    delProduct(id) {
        // let indexProduct = this.products.findIndex(product => product.id == id);

        // if (indexProduct >= 0) {
        //     if (this.products[indexProduct].units == 0) {
        //         let productDelete = this.products[indexProduct];
        //         this.products.splice(indexProduct, 1);
        //         return productDelete;
        //     } else {
        //         return null;
        //     }
        // }
        // return null;

        let productDel = this.findProduct(id);
        return this.products.splice(this.products.findIndex(product => product.id == id), 1);

        // if(productDel && productDel.units == 0){
        //     return this.products.splice(this.products.findIndex(product => product.id == id), 1);
             
        // }
    }

    /**
     * Modifica las unidades en stock de un producto
     *
     * @param {number} id - Id del producto a actualizar
     * @param {number} cant - Cantidad de unidades a sumar o restar
     * @returns {boolean} Resultado de la modificación de unidades o false si el producto no existe
     */
    changeProductUnits(id, cant) {
        let indexProduct = this.products.findIndex(product => product.id == id);

        if (indexProduct >= 0) {
            let productChange = this.products[indexProduct];
            return productChange.changeUnits(cant);
            // se puede en una linea
        }
        return false;
    }

    /**
     * Calcula el importe total de todos los productos del almacén
     *
     * @returns {string} - Importe total formateado con dos decimales
     */
    totalImport() {
        let importe = this.products.reduce((total, product) => total += product.productImport(), 0);
        // console.log(importe)
        return importe.toFixed(2);
    }

    /**
     * Filtra los productos cuyo stock está por debajo de un límite dado
     *
     * @param {number} numUnits - Número mínimo de unidades (límite)
     * @returns {Product[]} - Array con los productos que tienen menos unidades que `numUnits`
     */
    underStock(numUnits) {
        let productsLowUnits = this.products.filter(product => product.units < numUnits);
        return productsLowUnits;
    }

    /**
     * Ordena los productos del almacén de mayor a menor según sus unidades en stock
     *
     * @returns {Product[]} - Array de productos ordenado descendentemente por unidades
     */
    orderByUnits() {
        // function sortUnitsDesc(product1, product2) {
        //     return product2.getUnits - product1.getUnits;
        // }
        // return this.products.sort(sortUnitsDesc)

        return this.products.sort((producto1, producto2) => producto2.getUnits - producto1.getUnits)
    }

    /**
     * Ordena los productos del almacén alfabéticamente por su nombre
     *
     * @returns {Product[]} - Array de productos ordenado alfabéticamente
     */
    orderByName() {
        // function sortName(producto1, producto2) {
        //     return producto1.getName.localeCompare(producto2.getName);
        // }
        // return this.products.sort(sortName);

        return this.products.sort((p1, p2) => p1.getName.localeCompare(p2.getName))
    }

}