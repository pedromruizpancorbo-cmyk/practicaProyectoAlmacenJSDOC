import { Controller } from "./controller/controller.js";

/**
 * Instancia principal del controlador de la aplicación de almacén
 * @type {Controller}
 */
const storeApp = new Controller();
storeApp.init();
console.log(storeApp.store.getProducts)

/**
 * Valida el campo modificado del formulario, actualiza su mensaje de error
 * y alterna la clase CSS `is-invalid`
 *
 * @param {Event} event - Evento change disparado por un campo del formulario
 */
storeApp.form.addEventListener('change', (event) => {
    const input = event.target;
    const divError = storeApp.form.querySelector(`#${input.id} + div.error`)
    let mensaje = storeApp.customErrorValidationMessage(input);

    if (divError) {
        divError.textContent = mensaje;
    }

    if (mensaje) {
        input.classList.add('is-invalid');
    } else {
        input.classList.remove('is-invalid');
    }

})

/**
 * Gestiona el envío del formulario: valida todos los campos y añade un nuevo producto
 * o actualiza uno existente según el id del formulario (newProd o updateProd)
 *
 * @param {SubmitEvent} event - Evento submit del formulario
 */
storeApp.form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!storeApp.form.checkValidity()) {
        for (let input of storeApp.inputs) {
            storeApp.validarCampo(input);
        }
        return;
    }

    let id = document.getElementById('newprod-id').value;
    let name = document.getElementById('newprod-name').value;
    let price = Number(document.getElementById('newprod-price').value);
    let units = Number(document.getElementById('newprod-units').value);

    if (storeApp.form.id === 'newProd') {
        storeApp.addProductToStore({ name, price, units });
    } else {
        storeApp.changeProductInStore({ productId: id, name, price, units });

        storeApp.form.id = 'newProd';
        document.getElementById('newprod-id').removeAttribute('disabled');
        document.getElementById('newProd-add').textContent = 'Añadir';
        storeApp.form.reset();
    }
});

/**
 * Gestiona el reinicio del formulario. Si está en modo edición (updateProd),
 * restaura los valores originales del producto seleccionado en lugar de vaciar los campos
 *
 * @param {Event} event - Evento reset del formulario.
 */
storeApp.form.addEventListener('reset', (event) => {
    if (storeApp.form.id === 'updateProd') {
        event.preventDefault();
        let id = document.getElementById('newprod-id').value;
        let producto = storeApp.store.findProduct(id);

        if (producto) {
            document.getElementById('newprod-name').value = producto.getName;
            document.getElementById('newprod-price').value = producto.getPrice;
            document.getElementById('newprod-units').value = producto.getUnits;
        }
    }
});


