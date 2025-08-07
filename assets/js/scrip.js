// DOM
// Constante del formulario obtenida por el ID
const form = document.getElementById("crud-form");   
const nameInput = document.getElementById("name"); 
const ageInput = document.getElementById("age");  
const gradeInput = document.getElementById("grade");  
const sectionInput = document.getElementById("section");  
const emailInput = document.getElementById("email");  
const averageInput = document.getElementById("average");  
const tablaAlumnos = document.getElementById("table-data-alumnos");  
const btnCancelar = document.getElementById("cancel");    

let idEditando = null;

// event para crear y actualizar 
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const Nombre =  nameInput.value;
    const Edad = ageInput.value;
    const Curso = gradeInput.value;
    const Seccion = sectionInput.value;
    const Correo = emailInput.value;
    const Promedio = averageInput.value;

    if(idEditando){
        await db.collection('alumnos').doc(idEditando).update({Nombre, Edad, Curso, Seccion, Correo, Promedio});
        idEditando = null;
        form.querySelector('button[type="submit"]').textContent = 'Guardar';
        btnCancelar.style.display = 'none';
    } else{
        await db.collection('alumnos').add({Nombre, Edad, Curso, Seccion, Correo, Promedio});
    }
    form.reset();
});

// funcion para mostrar los datos en la tabla
function mostrarDatos(){
    db.collection('alumnos').onSnapshot((snapshot) => {
        tablaAlumnos.innerHTML = '';
        snapshot.forEach(doc => {
            const data = doc.data();
            const tr = document.createElement('tr');
            tr.innerHTML = `
            <td>${data.Nombre}</td>
            <td>${data.Edad}</td>
            <td>${data.Curso}</td>
            <td>${data.Seccion}</td>
            <td>${data.Correo}</td>
            <td>${data.Promedio}</td>
            <td>
             <button style="background-color: blue;" onclick="editarUsuario('${doc.id}', '${data.Nombre}', '${data.Edad}', '${data.Curso}' , '${data.Seccion}' , '${data.Correo}' , '${data.Promedio}')"><i class="fa-solid fa-edit"></i> Editar</button>
             <button onclick="eliminarUsuario('${doc.id}')"><i class="fa-solid fa-trash"></i> Eliminar</button>
            </td>
            `;
            tablaAlumnos.appendChild(tr);
        });
    });
}

//llamado funcion para mostrar
mostrarDatos();

// Editar usuario
window.editarUsuario = (id, Nombre, Edad, Curso, Seccion, Correo, Promedio) => {
    idEditando = id;
    nameInput.value = Nombre;
    ageInput.value = Edad;
    gradeInput.value = Curso;
    sectionInput.value = Seccion;
    emailInput.value = Correo;
    averageInput.value = Promedio;
    form.querySelector('button[type="submit"]').textContent = 'Actualizar';
    btnCancelar.style.display = 'inline';
};

btnCancelar.addEventListener('click', () => {
    idEditando = null;
    form.reset();
    form.querySelector('button[type="submit"]').textContent = 'Guardar';
    btnCancelar.style.display = 'none';
});


// Eliminar usuario
window.eliminarUsuario = async (id) => {
    if(confirm('¿Seguro que deseas eliminar este usuario?')){
        await db.collection('alumnos').doc(id).delete();
    }
};


