import { View } from "../view/view.js";
import { Store } from "../model/store.js";
import { getAllProducts } from "../services/fetch.js";
import { addProduct } from "../services/fetch.js";
import { delProduct } from "../services/fetch.js";
import { updateProduct } from "../services/fetch.js";


export class Controller {

    
    /**
     * Constructor de la clase Controller
     *
     * @constructor
     */
    constructor() {
        this.store = new Store(1);
        this.view = new View();
        this.form = document.querySelector('form');
        this.inputs = document.querySelectorAll('input[name]');

    }

    
    /**
     * Inicializa la clase cargando los productos a través de una petición a nuestra BBDD
     *
     * @async 
     */
    async init() {
        let productsBD = await getAllProducts();

        if (productsBD) {
            for (const p of productsBD) {
                this.loadProduct(p)
            }
        }

    }

    
    /**
     * Carga un nuevo producto en el almacén, actualiza la tabla y el importe total,
     * y asigna los manejadores de eventos a sus botones de acción (sumar, restar, modificar y borrar).
     *
     *
     * @param {{ id: number, name: string, price: number, units: number }} param0 - Objeto con los datos del producto
     * @param {*} param0.id - Id del producto
     * @param {*} param0.name  - Nombre del producto
     * @param {*} param0.price  - Precio del producto
     * @param {*} param0.units  - Unidades del producto
     */
    loadProduct({ id, name, price, units }) {
        try {
            //añadimos el producto al almacén
            const producto = this.store.addProduct(id, name, price, units);

            //Actualizamos la vista
            //añadir una nueva fila a la tabla
            this.view.renderNewProduct(producto)

            //Actualizar el total
            this.view.renderStoreImport(this.store.totalImport())


            document.getElementById(`sumar${producto.getId}`).addEventListener('click', () => {
                this.changeProductStock({ productId: producto.getId, units: 1 })
            });

            document.getElementById(`restar${producto.getId}`).addEventListener('click', () => {
                if (producto.getUnits == 0) {
                    document.getElementById(`restar${producto.getId}`).setAttribute('disabled', 'true');
                    this.view.renderErrorMessage("Las unidades no pueden bajar de 0")
                } else this.changeProductStock({ productId: producto.getId, units: -1 })
            });

            document.getElementById(`modificar${producto.getId}`).addEventListener('click', () => {
                let inputId = document.getElementById('newprod-id');
                let inputName = document.getElementById('newprod-name');
                let inputPrice = document.getElementById('newprod-price');
                let inputUnits = document.getElementById('newprod-units');
                let boton = document.getElementById('newProd-add');

                boton.textContent = "Cambiar";
                this.form.setAttribute('id', 'updateProd');

                inputId.value = producto.getId;
                inputId.setAttribute('disabled', true);
                inputName.value = producto.getName;
                inputPrice.value = producto.getPrice;
                inputUnits.value = producto.getUnits;
            });

            document.getElementById(`borrar${producto.getId}`).addEventListener('click', () => {
                this.deleteProductFromStore(producto.getId)
            });

        } catch (error) {
            this.view.renderErrorMessage('Error al añadir el producto');
        }
    }

    
    /**
     * Añade productos al almacén y a la BBDD y actualiza la vista.
     *
     * @async
     * @param {{ id: number, name: string, price: number, units: number }} param0 - Objeto con los datos del producto
     * @param {*} param0.id - Id del producto
     * @param {*} param0.name  - Nombre del producto
     * @param {*} param0.price  - Precio del producto
     * @param {*} param0.units  - Unidades del producto
     * 
     */
    async addProductToStore({ name, price, units }) {
        const newProduct = await addProduct(name, price, units);
        if (newProduct) {
            this.loadProduct(newProduct);
        } else {
            this.view.renderErrorMessage('Error al añadir el producto');
        }
    }

    
    /**
     * Elimina un producto del almacén y de la BBDD y actualiza la vista. Pide confirmación al usuario antes de eliminar. 
     *
     * @async
     * @param {*} productId - Id del producto a eliminar
     * 
     */
    async deleteProductFromStore(productId) {

        if (!productId) {
            this.view.renderErrorMessage('Falta id del producto');
        }

        let producto = this.store.findProduct(productId);

        if (!producto) {
            this.view.renderErrorMessage('Producto no encontrado');
            return;
        }


        try {

            let resp = window.confirm("¿Seguro que desea eliminar el producto " + producto.getName + " (" + producto.getId + ")?")
            if (resp) {
                if (producto.getUnits > 0) {
                    let resp2 = window.confirm("El producto tiene " + producto.getUnits + " unidades. ¿Desea eliminar?")
                    if (resp2) {
                        let borrado = await delProduct(productId);
                        if (borrado) {
                            this.store.delProduct(productId)
                            this.view.renderDelProduct(productId)
                            this.view.renderStoreImport(this.store.totalImport())
                        }
                    }
                } else {
                    let borrado = await delProduct(productId);
                    if (borrado) {
                        this.store.delProduct(productId)
                        this.view.renderDelProduct(productId)
                        this.view.renderStoreImport(this.store.totalImport())
                    }
                }
            }

        } catch (error) {
            this.view.renderErrorMessage("Error al borrar el producto")
        }
    }

    
    /**
     * Actualiza la cantidad de unidades de un producto en la BBDD y en el almacén y actualiza la vista.
     *
     * @async
     * @param {{ productId: number, units: number }} param0 - Objeto con los datos del producto
     * @param {*} param0.productId - Id del producto
     * @param {*} param0.units - Unidades del producto
     */
    async changeProductStock({ productId, units }) {
        if (!productId) {
            this.view.renderErrorMessage('Falta id del producto');
        }

        let producto = this.store.findProduct(productId);

        if (!producto) {
            this.view.renderErrorMessage('Producto no encontrado');
            return;
        }

        try {
            let actualizado = await updateProduct(productId, producto.getName, producto.getPrice, producto.getUnits + units);
            if (actualizado) {
                this.store.changeProductUnits(productId, units);
                this.view.renderChangeStock(producto);
                this.view.renderStoreImport(this.store.totalImport())
            }

        } catch (error) {
            this.view.renderErrorMessage("Error al cambiar stock del producto")
        }

    }

    
    /**
     * Modifica y actualiza un producto en la BBDD y en el almacén y actualiza la vista.
     *
     * @async
     * @param {{ productId: number, name: string, price: number, units: number }} param0 - Objeto con los datos del producto
     * @param {*} param0.productId - Id del producto
     * @param {*} param0.name - Nombre del producto
     * @param {*} param0.price - Precio del producto
     * @param {*} param0.units  - Unidades del producto
     *  
     */
    async changeProductInStore({ productId, name, price, units }) {
        if (!productId) {
            this.view.renderErrorMessage('Falta id del producto');
        }

        let producto = this.store.findProduct(productId);

        if (!producto) {
            this.view.renderErrorMessage('Producto no encontrado');
            return;
        }

        try {

            let actualizado = await updateProduct(productId, name, price, units);
            if (actualizado) {

                producto.setName = name;
                producto.setPrice = price;
                producto.setUnits = units;

                this.view.renderEditProduct(producto);
                this.view.renderStoreImport(this.store.totalImport())
            }

        } catch (error) {
            console.error("ERROR REAL:", error);
            this.view.renderErrorMessage("Error al modificar el producto")
        }

    }

    
    /**
     * Valida un campo del formulario, muestra el mensaje de error en el contenedor `div`
     * de ese campo y añade o elimina la clase CSS `is-invalid` según el resultado
     *
     * @param {*} input - Campo del formulario
     */
    validarCampo(input) {
        if (input.id) {
            const divError = this.form.querySelector(`#${input.id} + div`)
            let mensaje = this.customErrorValidationMessage(input)

            if (divError) {
                divError.textContent = mensaje;

            }

            if (mensaje) {
                input.classList.add('is-invalid');
            } else {
                input.classList.remove('is-invalid');
            }
        }
    }

    
    /**
     * Evalúa la validez de un campo del formulario y devuelve un mensaje
     * de error personalizado según la restricción incumplida
     *
     * @param {*} input - Campo del formulario
     * @returns {string} - Mensaje de error correspondiente con el tipo de campo
     */
    customErrorValidationMessage(input) {

        if (input.checkValidity()) {
            return '';
        }

        if (input.validity.valueMissing) {
            return 'El campo es obligatorio'
        }

        if (input.validity.rangeUnderflow) {
            return `El valor mínimo es ${input.min}`
        }

        if (input.validity.rangeOverflow) {
            return `El valor máximo es ${input.max}`
        }

        if (input.validity.tooShort) {
            return `Debes introducir al menos ${input.minLength} caracteres`
        }

        if (input.validity.tooLong) {
            return `Debes introducir como máximo ${input.maxLength} caracteres`
        }

        if (input.validity.patternMismatch) {
            return `El valor introducido no cumple con lo pedido` //Poner el patron a cumplir
        }

        return 'Error en el campo'
    }

}