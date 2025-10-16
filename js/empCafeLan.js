function compra(){
    const resp = prompt ("¿Desea comprar este producto? (si/no)");
    if (resp && resp.toLowerCase() === "si"){
        alert("Producto comprado exitosamente");
    }
}

function test(){
    alert("Su formulario fue mandado exitosamente");
}