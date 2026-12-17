
export class View {
    constructor() {
        this.msg = document.getElementById('messages');
        this.total = document.getElementById('total')
        this.table = document.getElementById('store').getElementsByTagName('tbody')[0]
    }

    //Renderiza un nuevo producto al final de la tabla
    renderNewProduct(prod) {
        console.log('producto a añadir', prod)

        let newRow = this.table.insertRow()
        newRow.setAttribute('id', prod.getId)

        newRow.insertCell().textContent = prod.getId;
        newRow.insertCell().textContent = prod.getName;
        newRow.insertCell().textContent = prod.getUnits;
        newRow.insertCell().textContent = prod.getPrice + " €";
        newRow.insertCell().textContent = prod.productImport() + " €";

        let acciones = newRow.insertCell();

        acciones.innerHTML = `
        <div class="invisible">
            <span id='sumar${prod.getId}'>⬆️</span>
            <span id='restar${prod.getId}'>⬇️</span>
            <span id='modificar${prod.getId}'>✏️</span>
            <span id='borrar${prod.getId}'>❌</span>
        </div>
        `;

        let contenedor = acciones.querySelector('div');
        newRow.addEventListener('mouseenter', () => {
            contenedor.classList.remove('invisible');
        });

        
        newRow.addEventListener('mouseleave', () => {
            contenedor.classList.add('invisible');
        });
    }

    renderDelProduct(idProduct) {
        let rowToDelete = this.table.querySelector(`tr[id="${idProduct}"]`);

        if (rowToDelete) {
            rowToDelete.remove();
        }
    }

    renderChangeStock(product) {
        let changeRow = this.table.querySelector(`tr[id="${product.getId}"]`);

        changeRow.cells[2].textContent = product.getUnits;
        changeRow.cells[4].textContent = product.productImport() + " €";
    }

    renderEditProduct(product) {
        let editRow = this.table.querySelector(`tr[id="${product.getId}"]`);

        editRow.cells[0].textContent = product.getId;
        editRow.cells[1].textContent = product.getName;
        editRow.cells[2].textContent = product.getUnits;
        editRow.cells[3].textContent = product.getPrice + " €";
        editRow.cells[4].textContent = product.productImport() + " €";
    }

    renderStoreImport(number) {
        let newP = document.createElement('p');
        newP.innerHTML = "<strong>Importe total: " + number + " €</strong>"
        this.total.replaceChildren(newP);

        // this.total.innerHTML = "<p><strong>Importe total: " + number + " €</strong></p>";
    }

    renderErrorMessage(message) {
        let newDiv = document.createElement('div');
        newDiv.setAttribute('class', 'col-sm-12 alert alert-danger');

        let span1 = document.createElement('span')
        span1.textContent = message;

        let button = document.createElement('button');
        button.setAttribute('type', 'button')
        button.setAttribute('class', 'close')
        button.setAttribute('aria-label', 'Close')
        // button.setAttribute('onclick', 'this.parentElement.remove()')

        let span2 = document.createElement('span')
        span2.setAttribute('aria-hidden', 'true')
        span2.textContent = 'X'

        button.append(span2)

        newDiv.append(span1)
        newDiv.append(button)
        
       // this.msg.replaceChildren(newDiv)
       this.msg.append(newDiv)
        setTimeout(()=>{
            this.msg.innerHTML = "";
        }, 5000)
    }

    
}