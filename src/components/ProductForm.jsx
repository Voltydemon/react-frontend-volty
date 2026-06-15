import React, { useState } from 'react';

function ProductForm() {

const [nombre, setNombre] = useState('');
const [precio, setPrecio] = useState('');
const [categoria, setCategoria] = useState('');
const [imagen, setImagen] = useState(null);
const [descripcion, setDescripcion] = useState('');
const [stock, setStock] = useState('');
const [visualizacion, setVisualizacion] = useState('');
const [errores, setErrores] = useState({});
const [productos, setProductos] = useState([]);

const validarFormulario = () => {

let nuevosErrores = {};

if(nombre.trim() === ''){
nuevosErrores.nombre='El nombre es obligatorio';
}

if(precio===''){
nuevosErrores.precio='El precio es obligatorio';
}
else if(precio<=0){
nuevosErrores.precio='Debe ser mayor a 0';
}

if(categoria===''){
nuevosErrores.categoria='Seleccione una plataforma';
}

if(descripcion.trim() === ''){
nuevosErrores.descripcion='La descripción es obligatoria';
}

if(stock === ''){
nuevosErrores.stock='El stock es obligatorio';
}
else if(stock < 0){
nuevosErrores.stock='El stock no puede ser negativo';
}

if(!imagen){
nuevosErrores.imagen='Suba una portada';
}

setErrores(nuevosErrores);

return Object.keys(nuevosErrores).length===0;

};

const verImagen=(e)=>{

const archivo=e.target.files[0];

if(archivo){

if(archivo.size > 2 * 1024 * 1024){

setErrores({
...errores,
imagen:'La imagen supera el tamaño permitido de 2MB'
});

return;

}

setImagen(archivo);

setVisualizacion(
URL.createObjectURL(archivo)
);

}

};

const guardarProducto=(e)=>{

e.preventDefault();

if(validarFormulario()){

const nuevoProducto={

nombre,
descripcion,
precio,
categoria,
stock,
visualizacion

};

setProductos([
...productos,
nuevoProducto
]);

setNombre('');
setPrecio('');
setCategoria('');
setDescripcion('');
setStock('');
setImagen(null);
setVisualizacion('');
setErrores({});

}

};

const eliminarProducto=(index)=>{

const confirmar=window.confirm(
'¿Desea eliminar este producto?'
);

if(confirmar){

const nuevosProductos=
productos.filter(
(_,i)=>i!==index
);

setProductos(nuevosProductos);

}

};

return(

<div className="contenedor">

<h1>SaveGames</h1>

<p className="descripcion-app">
Nosotros, SaveGames, Te ofrecemos la oportunidad de que TU gestiones tu catálogo de productos tecnológicos de forma rápida y sencilla, y 
todo a tu gusto agregando productos, controlando el stock y administra tu inventario en tiempo real!!!.
</p>    

<h1>🎮 Catálogo Gamer</h1>

<form onSubmit={guardarProducto}>

<label>Nombre del videojuego</label>

<input
type="text"
value={nombre}
onChange={(e)=>setNombre(e.target.value)}
/>

{errores.nombre &&
<p className="error">
{errores.nombre}
</p>
}

<label>Descripción</label>

<textarea
value={descripcion}
onChange={(e)=>setDescripcion(e.target.value)}
/>

{errores.descripcion &&
<p className="error">
{errores.descripcion}
</p>
}

<label>Precio</label>

<input
type="number"
value={precio}
onChange={(e)=>setPrecio(e.target.value)}
/>

{errores.precio &&
<p className="error">
{errores.precio}
</p>
}

<label>Stock</label>

<input
type="number"
value={stock}
onChange={(e)=>setStock(e.target.value)}
/>

{errores.stock &&
<p className="error">
{errores.stock}
</p>
}

<label>Plataforma</label>

<select
value={categoria}
onChange={(e)=>setCategoria(e.target.value)}
>

<option value="">
Seleccione
</option>

<option value="PC">
PC
</option>

<option value="PlayStation">
PlayStation
</option>

<option value="Xbox">
Xbox
</option>

<option value="Nintendo">
Nintendo
</option>

</select>

{errores.categoria &&
<p className="error">
{errores.categoria}
</p>
}

<label>Portada del videojuego (no puede superar los 2MB)</label>

<input
type="file"
accept="image/*"
onChange={verImagen}
/>

{errores.imagen &&
<p className="error">
{errores.imagen}
</p>
}

{visualizacion && (

<div>

<h3>Vista previa</h3>

<img
src={visualizacion}
alt="preview"
className="visualizacion"
/>

</div>

)}

<button type="submit">

Guardar Juego

</button>

</form>

<hr/>

<h2>
🎮 Juegos Registrados
</h2>

<p>
Productos Registrados: {productos.length}
</p>

<div className="lista-productos">

{productos.map(
(producto,index)=>(

<div
className="card"
key={index}
>

<img
src={producto.visualizacion}
alt={producto.nombre}
/>

<h3>

{producto.nombre}

</h3>

<p>
{producto.descripcion}
</p>

<p>

💰 ${producto.precio}

</p>

<p>

🕹️ {producto.categoria}

</p>

<p>
📦 Stock: {producto.stock}
</p>

<button
onClick={()=>eliminarProducto(index)}
>
Eliminar
</button>

</div>

)
)}

</div>

</div>

);

}



export default ProductForm;