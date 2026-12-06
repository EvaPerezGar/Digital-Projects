&#x20;\<div align="center">

\<img width="100%" src="[https://capsule-render.vercel.app/api?type=rect&color=0B1220&height=8](https://capsule-render.vercel.app/api?type=rect\&color=0B1220\&height=8)" />

\<br/>\<br/>

# VACATION BALANCE TRACKER

**EMPLOYEE LEAVE MANAGEMENT APPLICATION**

Gestión, seguimiento y administración de vacaciones y permisos laborales.

\<br/>

\<a href="[https://vacation-balance-tracker.vercel.app/](https://vacation-balance-tracker.vercel.app/)"> \<img src="[https://img.shields.io/badge/↗\_ABRIR_VACATION_TRACKER-123B63?style=for-the-badge&labelColor=0B1220](https://img.shields.io/badge/↗_ABRIR_VACATION_TRACKER-123B63?style=for-the-badge\&labelColor=0B1220)" /> \</a>

\<br/>\<br/>

\<img src="[https://img.shields.io/badge/HTML5-263B53?style=flat-square&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-263B53?style=flat-square\&logo=html5\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/CSS3-263B53?style=flat-square&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-263B53?style=flat-square\&logo=css3\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/JavaScript-263B53?style=flat-square&logo=javascript&logoColor=white](https://img.shields.io/badge/JavaScript-263B53?style=flat-square\&logo=javascript\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/Supabase-263B53?style=flat-square&logo=supabase&logoColor=white](https://img.shields.io/badge/Supabase-263B53?style=flat-square\&logo=supabase\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/PostgreSQL-263B53?style=flat-square&logo=postgresql&logoColor=white](https://img.shields.io/badge/PostgreSQL-263B53?style=flat-square\&logo=postgresql\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/Vercel-263B53?style=flat-square&logo=vercel&logoColor=white](https://img.shields.io/badge/Vercel-263B53?style=flat-square\&logo=vercel\&logoColor=white)" />

\<br/>\<br/>

\<img width="100%" src="[https://capsule-render.vercel.app/api?type=rect&color=E5E7EB&height=1](https://capsule-render.vercel.app/api?type=rect\&color=E5E7EB\&height=1)" />

\</div>

## 01. DESCRIPCIÓN

Vacation Balance Tracker es una aplicación web diseñada para centralizar la gestión de vacaciones y permisos laborales dentro de una organización.

Integra herramientas de consulta de saldos, creación de solicitudes, seguimiento de ausencias y administración de aprobaciones en un mismo entorno. Permite a los empleados consultar sus días disponibles y gestionar sus solicitudes, mientras que los responsables pueden revisar y administrar las ausencias de sus equipos desde una única interfaz.

El proyecto combina desarrollo frontend, gestión de datos mediante Supabase y reglas de negocio para el cálculo de días laborables, validación de solicitudes y control de diferentes categorías de permisos.

## 02. FUNCIONALIDADES

### 01 - Gestión de vacaciones y saldos

- Consulta de días totales, utilizados y disponibles.
- Visualización del saldo correspondiente a cada categoría de ausencia.
- Indicadores visuales del consumo de vacaciones.
- Seguimiento de días pendientes y solicitudes en curso.
- Gestión de días correspondientes al año anterior (*previous year balance*).
- Resumen del saldo disponible antes y después de realizar una solicitud.

### 02 - Solicitudes de vacaciones y permisos

- Creación de nuevas solicitudes de ausencia.
- Selección de categorías y subcategorías de permisos.
- Configuración de fechas de inicio y finalización.
- Cálculo automático de días laborables.
- Inclusión de descripciones adicionales.
- Validación de fechas y disponibilidad de días.
- Posibilidad de añadir varias solicitudes antes de enviarlas.
- Consulta del historial de solicitudes personales.
- Cancelación de solicitudes pendientes.

### 03 - Categorías de ausencias

La aplicación contempla seis categorías principales:

| CATEGORÍA        | APLICACIÓN                              |
| :--------------- | :-------------------------------------- |
| **Holidays**     | Vacaciones anuales                      |
| **Easter**       | Permisos de Semana Santa                |
| **Christmas**    | Permisos de Navidad                     |
| **Other**        | Otros permisos y ausencias justificadas |
| **Long Weekend** | Puentes y fines de semana largos        |
| **Birthday**     | Día libre por cumpleaños                |

La categoría de otros permisos contempla diferentes supuestos, como matrimonio, mudanza, fallecimiento de familiares, deberes públicos, exámenes oficiales y consultas médicas, entre otros.

### 04 - Calendario y cálculo de días

- Cálculo automático de días laborables entre dos fechas.
- Exclusión de sábados y domingos.
- Consideración de festivos corporativos según la oficina.
- Validación de los periodos permitidos para Semana Santa.
- Validación del periodo navideño, comprendido entre el 24 de diciembre y el 6 de enero.
- Aplicación de límites de duración para determinados permisos.
- Comprobación del saldo disponible antes del envío.

### 05 - Historial y seguimiento de solicitudes

- Consulta de solicitudes enviadas.
- Identificación del estado de cada solicitud.
- Diferenciación entre Pending, Approved, Rejected y Cancelled.
- Visualización de fechas, duración y descripción de las ausencias.
- Registro de motivos de rechazo.
- Consulta de documentos asociados a determinadas solicitudes.

### 06 - Panel de administración y aprobaciones

- Diferenciación entre los perfiles Employee y Manager.
- Consulta de solicitudes de los miembros del equipo.
- Panel de solicitudes pendientes de aprobación.
- Indicadores de solicitudes pendientes, aprobadas y rechazadas.
- Aprobación y rechazo de solicitudes.
- Registro del motivo de rechazo.
- Posibilidad de imputar determinadas vacaciones al saldo del año anterior.
- Consulta de solicitudes recientemente procesadas.

### 07 - Gestión de empleados y perfiles

- Consulta de información personal y profesional.
- Visualización del área o departamento.
- Consulta de modalidad de trabajo.
- Identificación de la oficina correspondiente.
- Consulta del correo electrónico del responsable.
- Visualización de fechas relevantes, como incorporación y cumpleaños.
- Selección del empleado para consultar su información en el entorno de gestión.

## 03. TECNOLOGÍAS

| TECNOLOGÍA     | APLICACIÓN                         |
| :------------- | :--------------------------------- |
| **HTML5**      | Estructura de la interfaz          |
| **CSS3**       | Diseño y presentación visual       |
| **JavaScript** | Lógica de negocio e interactividad |
| **Supabase**   | Conexión y gestión de datos        |
| **PostgreSQL** | Persistencia de información        |
| **REST API**   | Comunicación con la base de datos  |
| **GitHub**     | Control de versiones               |
| **Vercel**     | Despliegue y alojamiento           |

La comunicación con Supabase se realiza mediante peticiones HTTP a su API REST, sin utilizar el SDK `supabase-js`.

## 04. ARQUITECTURA DEL PROYECTO

El proyecto utiliza una estructura organizada por directorios que separa los recursos gráficos, las hojas de estilo, la lógica de aplicación y la documentación.

**Estructura de directorios**

```text
vacation tracker/
│
├── assets/          Recursos gráficos y multimedia
│
├── css/             Hojas de estilo
│
├── js/              Lógica y funcionalidades
│
├── README.md        Documentación del proyecto
│
└── index.html       Punto de entrada
```

Esta organización facilita el mantenimiento del código y permite ampliar las funcionalidades de forma estructurada.

La aplicación integra diferentes áreas funcionales para la consulta de saldos, creación de solicitudes, validación de ausencias, administración de aprobaciones y gestión de perfiles.

## 05. BASE DE DATOS Y GESTIÓN DE INFORMACIÓN

Vacation Balance Tracker utiliza Supabase como servicio de almacenamiento remoto, con PostgreSQL como sistema de gestión de bases de datos.

La información se organiza en diferentes entidades relacionadas con los empleados, sus saldos, las solicitudes de ausencia y los festivos de la organización.

### Estructura de datos

| TABLA               | FUNCIÓN                                             |
| :------------------ | :-------------------------------------------------- |
| `employees`         | Información personal y profesional de los empleados |
| `employee_balances` | Días asignados por empleado y categoría             |
| `leave_requests`    | Registro de solicitudes de vacaciones y permisos    |
| `company_holidays`  | Festivos corporativos asociados a cada oficina      |

### Gestión de solicitudes

Cada solicitud contempla información relacionada con:

- Identificación del empleado.
- Categoría y subcategoría de ausencia.
- Fechas de inicio y finalización.
- Número de días laborables solicitados.
- Estado de la solicitud.
- Fecha de envío.
- Descripción y motivo de rechazo.
- Información asociada al proceso de aprobación.

### Integración con Supabase

La aplicación utiliza la API REST de Supabase para consultar y actualizar los registros de la base de datos.

Las operaciones principales incluyen:

- Consulta de empleados y sus datos asociados.
- Recuperación de los saldos de vacaciones.
- Consulta de solicitudes y sus estados.
- Recuperación de festivos corporativos.
- Inserción y actualización de solicitudes.
- Sincronización de los cambios realizados por los responsables.

La aplicación también dispone de datos ficticios de demostración para permitir visualizar sus funcionalidades cuando no se encuentra disponible la conexión remota.

## 06. INSTALACIÓN Y EJECUCIÓN

Vacation Balance Tracker funciona como una aplicación web y no requiere un proceso de compilación ni instalación de dependencias.

### Ejecución local

1. Clonar el repositorio.
2. Abrir el proyecto en Visual Studio Code.
3. Iniciar un servidor local mediante Live Server.
4. Acceder a la dirección local proporcionada por el servidor.

### Configuración de Supabase

Para utilizar los servicios de almacenamiento remoto es necesario disponer de un proyecto de Supabase y configurar las tablas correspondientes a la estructura de datos de la aplicación.

La configuración debe incluir las tablas de empleados, saldos, solicitudes y festivos corporativos, junto con los campos y relaciones que utiliza la aplicación.

Si la conexión remota no está disponible, la aplicación puede mostrar los datos ficticios incluidos en el código para facilitar la demostración de la interfaz.

## 07. DESPLIEGUE

La aplicación está desplegada en **Vercel** y conectada al repositorio de GitHub para facilitar la publicación de nuevas versiones.

\<div align="center">

**ENTORNO DE PRODUCCIÓN**

[vacation-balance-tracker.vercel.app ↗](https://vacation-balance-tracker.vercel.app/)

\</div>

El archivo `index.html` actúa como punto de entrada de la aplicación. Las actualizaciones del código en GitHub pueden generar nuevos despliegues automáticamente.

## 08. EVOLUCIÓN DEL PROYECTO

Mejoras identificadas para futuras versiones:

- Implementación de autenticación individual para empleados y responsables.
- Incorporación de permisos de acceso diferenciados mediante roles.
- Desarrollo de un sistema de notificaciones para nuevas solicitudes y cambios de estado.
- Incorporación de un calendario corporativo con visualización conjunta de ausencias.
- Implementación de carga y almacenamiento real de documentos justificativos.
- Ampliación de los filtros de búsqueda y consulta de solicitudes.
- Incorporación de informes y estadísticas sobre ausencias por departamento y oficina.
- Mejoras de accesibilidad y navegación mediante teclado.

## 09. PROPIEDAD INTELECTUAL Y DERECHOS DE USO

\<div align="center">

\<img src="[https://img.shields.io/badge/COPYRIGHT-ALL_RIGHTS_RESERVED-123B63?style=for-the-badge](https://img.shields.io/badge/COPYRIGHT-ALL_RIGHTS_RESERVED-123B63?style=for-the-badge)" />

\</div>

**© 2026 Eva. Todos los derechos reservados.**

Vacation Balance Tracker es un proyecto original desarrollado íntegramente de forma individual por su autora. El diseño, la estructura, la interfaz de usuario, la organización del código, la arquitectura, la lógica de funcionamiento y los elementos originales de la aplicación están protegidos por la normativa de propiedad intelectual aplicable.

**Queda expresamente prohibido, sin autorización previa y por escrito de la titular:**

- Copiar, reproducir o reutilizar total o parcialmente el código fuente.
- Modificar, adaptar o crear obras derivadas a partir del proyecto.
- Redistribuir, publicar o compartir copias del código o de sus componentes originales.
- Utilizar el proyecto, su diseño o sus funcionalidades como base para desarrollar o comercializar aplicaciones propias.
- Eliminar o modificar los avisos de autoría y propiedad intelectual.

El acceso público al repositorio no implica la concesión de una licencia de uso, modificación, distribución o explotación del proyecto.

Las librerías, herramientas y servicios de terceros utilizados en Vacation Balance Tracker mantienen sus propias licencias y condiciones de uso.

**Este proyecto no se publica bajo una licencia de código abierto. Todos los derechos no concedidos expresamente quedan reservados a su titular.**

---

\<div align="center">

\<img width="100%" src="[https://capsule-render.vercel.app/api?type=rect&color=123B63&height=5](https://capsule-render.vercel.app/api?type=rect\&color=123B63\&height=5)" />

\</div>
