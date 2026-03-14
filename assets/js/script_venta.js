const propiedades_venta = [
  {
    nombre: "Apartamento en el centro de la ciudad",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBhcnRtZW50fGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=700&q=60",
    descripcion:
      "Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.",
    ubicacion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    costo: 2000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Apartamento luminoso con vista al mar",
    src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    descripcion:
      "Este elegante condominio moderno está ubicado en una tranquila zona residencial",
    ubicacion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    costo: 2200,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Condominio moderno en zona residencial",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbmRvfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=1000&q=60",
    descripcion:
      "Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.",
    ubicacion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    costo: 2000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Casa moderna con jardín",
    src: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    descripcion: "Amplia casa moderna con jardín y piscina",
    ubicacion: "456 Garden Street, Miami, FL",
    habitaciones: 4,
    costo: 3500,
    smoke: true,
    pets: true,
  },
];

const contenedor = document.getElementById("venta");

let template = "";

const render_propiedades_venta = () => {
  for (const pv of propiedades_venta) {
    template += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${pv.src}" class="card-img-top" alt="imagen propiedad">
          <div class="card-body">
            <h5 class="card-title">${pv.nombre}</h5>
            <p class="card-text">${pv.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${pv.ubicacion}</p>
            <p><i class="fas fa-bed"></i> ${pv.habitaciones} Habitaciones</p>
            <p><i class="fas fa-dollar-sign"></i> ${pv.costo}</p>

            <p class="${pv.smoke ? "text-success" : "text-danger"}">
              <i class="fas ${pv.smoke ? "fa-smoking" : "fa-smoking-ban"}"></i>
              ${pv.smoke ? "Permitido fumar" : "No se permite fumar"}
            </p>

            <p class="${pv.pets ? "text-success" : "text-danger"}">
              <i class="fas ${pv.pets ? "fa-paw" : "fa-ban"}"></i>
              ${pv.pets ? "Mascotas permitidas" : "No se permiten mascotas"}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  contenedor.innerHTML = template;
};

render_propiedades_venta();
