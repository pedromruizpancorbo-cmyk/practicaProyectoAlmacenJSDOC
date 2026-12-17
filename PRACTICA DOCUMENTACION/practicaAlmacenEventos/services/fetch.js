//? HACERLO COMO CLASE
const BASEURL = 'http://localhost:3000/productos/';
const sectionError = document.getElementById('messages');
// let productos = [];

/**
 * Realiza una petición mediante Fetch, devuelve la respuesta en formato JSON
 * y muestra el error en la interfaz durante 5 segundos si la petición falla
 *
 * @async
 * @param {string} url - URL de destino de la petición
 * @param {RequestInit} [options={}] - Opciones de configuración de fetch 
 * @returns {Promise<any>} - Datos devueltos por el servidor en formato JSON o undefined si ocurre un error
 */
export async function request(url, options = {}){
    try{
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`Error ${response.status} de la BBDD: ${response.statusText}`);

        const data = await response.json();
        
        return data;

    } catch(error){
        sectionError.textContent = error;
        setTimeout(()=>sectionError.innerHTML='', 5000)
    }
}


/**
 * Obtiene la lista completa de productos desde la base de datos
 *
 * @async
 * @returns {Promise<Object[]>} - Array con todos los productos o undefined si falla la petición
 */
export async function getAllProducts(){
    const products = await request(BASEURL)
    if(products){
        return products;
    }
}

/**
 * Envía una petición POST para crear un nuevo producto en la base de datos
 *
 * @async
 * @param {string} name - Nombre del producto
 * @param {number} price - Precio del producto
 * @param {number} units - Cantidad de unidades en stock
 * @returns {Promise<Object>} - Objeto del producto creado (con su ID asignado), o `undefined` si falla la petición.
 */
export async function addProduct(name, price, units){
    const options = {
        method: 'POST',
        headers: {'Content-type':'application/json'},
        body: JSON.stringify({name, price, units})
    }
    const newProduct = await request(BASEURL, options)
    if(newProduct){
        return newProduct;
    }
}

/**
 * Envía una petición DELETE para eliminar un producto de la base de datos por su id
 *
 * @async
 * @param {number} id - Id del producto a eliminar
 * @returns {Promise<Object>} - Respuesta del servidor tras la eliminación o undefined si falla la petición
 */
export async function delProduct(id){

    const options = {
        method: 'DELETE',
        headers: {'Content-type':'application/json'}
    }

    const product = await request(BASEURL + id, options)
    if(product){
        return product;
    }
}

/**
 * Envía una petición PATCH para actualizar los datos de un producto existente en la base de datos
 *
 * @async
 * @param {number|string} id - Id del producto a actualizar
 * @param {string} name - Nuevo nombre del producto
 * @param {number} price - Nuevo precio del producto
 * @param {number} units - Nueva cantidad de unidades en stock
 * @returns {Promise<Object|undefined>} - Objeto del producto actualizado o undefined si falla la petición
 */
export async function updateProduct(id, name, price, units){
    
    const options = {
        method: 'PATCH',
        headers: {'Content-type':'application/json'},
        body: JSON.stringify({name, price, units})
    }

    const product = await request(BASEURL + id, options)
    if(product){
        return product;
    }
}