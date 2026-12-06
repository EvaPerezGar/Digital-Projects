 <div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=0B1220&height=8" />

<br/><br/>

# VACATION BALANCE TRACKER

**EMPLOYEE LEAVE MANAGEMENT APPLICATION**

Gestión, seguimiento y administración de vacaciones y permisos laborales.

<br/>

<img src="https://img.shields.io/badge/HTML5-263B53?style=flat-square&logo=html5&logoColor=white" />
<img src="https://img.shields.io/badge/CSS3-263B53?style=flat-square&logo=css3&logoColor=white" />
<img src="https://img.shields.io/badge/JavaScript-263B53?style=flat-square&logo=javascript&logoColor=white" />
<img src="https://img.shields.io/badge/Supabase-263B53?style=flat-square&logo=supabase&logoColor=white" />
<img src="https://img.shields.io/badge/PostgreSQL-263B53?style=flat-square&logo=postgresql&logoColor=white" />
<img src="https://img.shields.io/badge/GitHub-263B53?style=flat-square&logo=github&logoColor=white" />

<br/><br/>

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=E5E7EB&height=1" />

</div>

## 01. DESCRIPCIÓN

Vacation Balance Tracker es una aplicación web diseñada para centralizar la gestión de vacaciones y permisos laborales dentro de una organización.

La plataforma permite consultar los días disponibles de cada empleado, registrar solicitudes de ausencia y realizar un seguimiento de su estado. Integra diferentes categorías de permisos, reglas de validación y un sistema de aprobación para responsables.

El proyecto combina desarrollo frontend con almacenamiento de datos en la nube mediante Supabase, facilitando la consulta y administración de la información de empleados, solicitudes y saldos de vacaciones.

## 02. FUNCIONALIDADES

### 01 - Panel de vacaciones y saldos

- Consulta del saldo total, utilizado, pendiente y disponible.
- Visualización de los días asignados por categoría.
- Seguimiento del porcentaje de vacaciones consumidas.
- Representación visual de los saldos mediante indicadores y gráficos de progreso.
- Consulta de días pendientes de aprobación.
- Gestión de vacaciones correspondientes a años anteriores (*carryover balance*).

### 02 - Gestión de solicitudes

- Creación de nuevas solicitudes de ausencia.
- Selección de categorías y subcategorías de permisos.
- Configuración de fechas de inicio y finalización.
- Cálculo automático de días laborables.
- Exclusión de fines de semana y festivos de empresa.
- Inclusión de descripciones adicionales.
- Validación de fechas y disponibilidad de días antes del envío.
- Posibilidad de incluir varias solicitudes en un mismo envío.

### 03 - Categorías de ausencias

La aplicación contempla seis categorías principales:

| CATEGORÍA | DESCRIPCIÓN |
|:---|:---|
| **Holidays** | Vacaciones anuales |
| **Easter** | Permisos correspondientes a Semana Santa |
| **Christmas** | Permisos correspondientes al periodo navideño |
| **Other** | Otros permisos y ausencias justificadas |
| **Long Weekend** | Puentes y fines de semana largos |
| **Birthday** | Día libre por cumpleaños |

La categoría de otros permisos incluye diferentes supuestos, como matrimonio, mudanza, fallecimiento de familiares, deberes públicos, exámenes oficiales y consultas médicas, entre otros.

### 04 - Reglas y validaciones

- Cálculo de días laborables según el calendario de cada oficina.
- Exclusión automática de sábados, domingos y festivos corporativos.
- Validación del periodo permitido para las solicitudes de Semana Santa.
- Validación del periodo navideño, comprendido entre el 24 de diciembre y el 6 de enero.
- Aplicación de límites de duración para determinados permisos.
- Comprobación del saldo disponible antes de enviar una solicitud.
- Diferenciación entre días del año actual y días procedentes del año anterior.

### 05 - Historial y seguimiento

- Consulta del historial de solicitudes personales.
- Identificación del estado de cada solicitud: Pending, Approved, Rejected o Cancelled.
- Visualización de fechas, duración y descripción de las ausencias.
- Cancelación de solicitudes pendientes.
- Registro de motivos de rechazo.

### 06 - Administración y aprobación

- Diferenciación entre los perfiles Employee y Manager.
- Panel de aprobación de solicitudes del equipo.
- Consulta de solicitudes pendientes y procesadas.
- Indicadores de solicitudes pendientes, aprobadas y rechazadas.
- Aprobación o rechazo de solicitudes.
- Registro del motivo de rechazo.
- Posibilidad de imputar determinadas vacaciones al saldo del año anterior.

### 07 - Gestión de perfiles

- Consulta de información personal y profesional.
- Visualización del departamento y modalidad de trabajo.
- Identificación de la oficina de referencia.
- Consulta del correo electrónico del responsable.
- Visualización de fechas relevantes, como incorporación y cumpleaños.

## 03. TECNOLOGÍAS

| TECNOLOGÍA | APLICACIÓN |
|:---|:---|
| **HTML5** | Estructura de la interfaz |
| **CSS3** | Diseño, estilos y adaptación responsive |
| **JavaScript** | Lógica de negocio e interactividad |
| **Supabase** | Conexión y gestión de datos en la nube |
| **PostgreSQL** | Persistencia de información |
| **REST API** | Comunicación con la base de datos |
| **GitHub** | Control de versiones |

La comunicación con Supabase se realiza mediante peticiones HTTP a su API REST, utilizando la clave pública de la aplicación y operaciones sobre
