# BuildPC - Configurador de presupuesto de un PC
Aplicación web para configurar un ordenador seleccionando sus componentes y calculando automáticamente el presupuesto, desarrollada con **React, Vite y Tailwind CSS**.

## Características
- Catálogo de componentes dividido en siete categorías: procesador, placa base, memoria RAM, almacenamiento, tarjeta gráfica, fuente de alimentación y caja.
- Selección de componentes para montar una configuración personalizada.
- Cálculo automático del subtotal, IVA (21 %) y precio total.
- Comprobación de compatibilidad entre el socket del procesador y la placa base.
- Estimación de la potencia necesaria y comprobación de la fuente de alimentación.
- Posibilidad de guardar hasta tres configuraciones con nombre.
- Persistencia de las configuraciones mediante localStorage.
- Carga y eliminación de configuraciones guardadas.
- Comparador de dos configuraciones con sus componentes y diferencias de precio.
- Filtro de precio máximo independiente para cada categoría.
- Posibilidad de restablecer la configuración actual.
- Diseño responsive para móviles, tablets y ordenadores.

## Tecnologías
- React
- JavaScript
- Vite
- Tailwind CSS
- HTML5
- CSS3
- localStorage

## Instalación y ejecución
Clonar el repositorio:
```bash
git clone https://github.com/AxelTheFox/tw-r2-alvaromartinez.git
cd tw-r2-alvaromartinez
```

Instalar dependencias:
```bash
npm install
```

Iniciar el proyecto:
```bash
npm run dev
```

## Estructura de componentes
- **App.jsx:** componente principal; gestiona los componentes seleccionados, los cálculos del presupuesto, la compatibilidad y las configuraciones guardadas.
- **Header.jsx:** muestra el encabezado y el nombre de la aplicación.
- **CategoryCard.jsx:** muestra los productos de cada categoría y permite seleccionarlos.
- **ProductCard.jsx:** representa cada componente del catálogo con sus características y precio.
- **PriceFilter.jsx:** permite filtrar los componentes según un precio máximo.
- **Summary.jsx:** muestra los componentes seleccionados y calcula el presupuesto con IVA.
- **CompatibilityAlert.jsx:** muestra los avisos de compatibilidad del procesador, la placa base y la fuente de alimentación.
- **SavedConfigurations.jsx:** permite guardar, cargar y eliminar configuraciones.
- **ConfigurationComparation.jsx:** compara dos configuraciones guardadas.
- **components.json:** contiene el catálogo de componentes y sus características.
- **index.css:** contiene los estilos globales de la aplicación.
