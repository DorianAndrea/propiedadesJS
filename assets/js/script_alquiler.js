const propiedades_alquiler = [
  {
    nombre: "Apartamento de lujo",
    src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    descripcion:
      "Este apartamento de lujo está ubicado en una exclusiva zona residencial",
    ubicacion: "123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    costo: 5000,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Apartamento acogedor en la montaña",
    src: "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
    descripcion:
      "Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas",
    ubicacion: "789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    costo: 1200,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Penthouse de lujo con terraza panorámica",
    src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    descripcion:
      "Este penthouse de lujo ofrece una terraza panorámica con vistas espectaculares",
    ubicacion: "567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    costo: 4500,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Loft moderno en el centro",
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    descripcion: "Loft moderno ideal para profesionales",
    ubicacion: "789 Downtown Ave, New York, NY",
    habitaciones: 1,
    costo: 1800,
    smoke: false,
    pets: true,
  },
];

const contenedor2 = document.getElementById("alquiler");

let templete2 = "";

const render_propiedades_alquiler = () => {
  for (const pa of propiedades_alquiler) {
    templete2 += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${pa.src}" class="card-img-top" alt="imagen propiedad">
          <div class="card-body">
            <h5 class="card-title">${pa.nombre}</h5>
            <p class="card-text">${pa.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${pa.ubicacion}</p>
            <p><i class="fas fa-bed"></i> ${pa.habitaciones} Habitaciones</p>
            <p><i class="fas fa-dollar-sign"></i> ${pa.costo}</p>

            <p class="${pa.smoke ? "text-success" : "text-danger"}">
              <i class="fas ${pa.smoke ? "fa-smoking" : "fa-smoking-ban"}"></i>
              ${pa.smoke ? "Permitido fumar" : "No se permite fumar"}
            </p>

            <p class="${pa.pets ? "text-success" : "text-danger"}">
              <i class="fas ${pa.pets ? "fa-paw" : "fa-ban"}"></i>
              ${pa.pets ? "Mascotas permitidas" : "No se permiten mascotas"}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  contenedor2.innerHTML = templete2;
};

render_propiedades_alquiler();
