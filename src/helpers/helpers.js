//funcion para comprobar si un objeto esta avcio
export const isObjEmpty = (obj)=>{
    //Si los atributos del objeto tienen longitud cero  y el constructor
    //es de tipo Object
    return Object.keys(obj).length=== 0 && obj.constructor === Object;
}

//nos permite convertir un texto en un texto plano y poderlo descargar
export const downloadTextAsFile = (filename, text)=>{
    let element = document.createElement('a'); //Creamos elemento tipo ancla
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(text));
    element.setAttribute("download", filename);
    //hacemos q el elemento no sea visible en el HTML
    element.style.display='none';
    //agregamos el elemento al body del HTML
    document.body.append(element);
    //Simulamos q damos clic al ancla
    element.click();
    //quitamos el elemento del body
    document.body.removeChild(element);
}