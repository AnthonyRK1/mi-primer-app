# Mi Primer App

Aplicacion movil creada con React Native, Expo Router y TypeScript. El proyecto incluye un menu principal, una pantalla de perfil y una pantalla de gustos personales.

## Que es React Native?

React Native es un framework open source para crear aplicaciones moviles Android y iOS usando React y JavaScript/TypeScript. En lugar de renderizar una pagina web dentro de la app, React Native usa componentes que se conectan con vistas nativas de cada plataforma, por eso una app puede verse y sentirse como una aplicacion nativa.

En React Native se construye la interfaz con componentes como `View`, `Text`, `Image`, `ScrollView` y `TextInput`. En este proyecto, por ejemplo, `View` funciona como contenedor, `Text` muestra contenido y `Image` carga una imagen desde una URL.

## Buenas practicas

- Usar TypeScript para detectar errores antes de ejecutar la app.
- Separar pantallas por archivo para mantener el codigo claro.
- Declarar constantes fuera del componente cuando no cambian durante el render.
- Reutilizar estilos con `StyleSheet.create`.
- Mantener nombres descriptivos para rutas, estilos y datos.
- Evitar `console.log` en versiones de produccion porque puede afectar el rendimiento.
- Probar la app en modo release cuando se revisa rendimiento, ya que el modo desarrollo hace mas trabajo interno.
- Usar listas optimizadas como `FlatList` cuando la cantidad de elementos crece.

## Estructura de proyecto

```text
mi-primer-app/
|-- assets/
|   |-- images/
|   `-- expo.icon/
|-- src/
|   `-- app/
|       |-- _layout.tsx
|       |-- index.tsx
|       |-- perfil.tsx
|       `-- gustos.tsx
|-- app.json
|-- package.json
|-- package-lock.json
|-- tsconfig.json
|-- eslint.config.js
`-- README.md
```

### Archivos principales

- `src/app/_layout.tsx`: configura la navegacion tipo Stack con Expo Router.
- `src/app/index.tsx`: pantalla inicial con enlaces a perfil y gustos.
- `src/app/perfil.tsx`: muestra datos personales e imagen de perfil.
- `src/app/gustos.tsx`: muestra una lista de gustos usando datos en un arreglo.
- `assets/`: contiene iconos e imagenes del proyecto.
- `package.json`: define dependencias y comandos como `npm run start`.

## Tipos de datos usados con `const`

| Archivo | Linea del `const` | Codigo | Tipo de dato | Linea en la vista |
| --- | ---: | --- | --- | --- |
| `src/app/index.tsx` | 4 | `const profileRoute = '/perfil' as Href;` | `string` tipado como `Href` | Linea 14: `<Link href={profileRoute}>` |
| `src/app/index.tsx` | 5 | `const likesRoute = '/gustos' as Href;` | `string` tipado como `Href` | Linea 18: `<Link href={likesRoute}>` |
| `src/app/index.tsx` | 26 | `const styles = StyleSheet.create({...});` | `object` de estilos | Lineas 9, 10, 11, 13, 14 y 18: `style={styles...}` |
| `src/app/perfil.tsx` | 3 | `const PROFILE_IMAGE = 'https://...jpg';` | `string` | Linea 9: `<Image source={{ uri: PROFILE_IMAGE }} />` |
| `src/app/perfil.tsx` | 25 | `const styles = StyleSheet.create({...});` | `object` de estilos | Lineas 8, 9, 11, 12, 14, 15, 16, 17 y 18: `style={styles...}` |
| `src/app/gustos.tsx` | 3 | `const likes = [...]` | `array` de objetos | Linea 29: `{likes.map((item) => (` |
| `src/app/gustos.tsx` | 40 | `const styles = StyleSheet.create({...});` | `object` de estilos | Lineas 24, 25, 28, 30, 31 y 32: `style={styles...}` |

### Ejemplo de arreglo de objetos

```tsx
const likes = [
  {
    title: 'Futbol',
    description: 'Me gusta ver torneos de futbol con equipos locales y extranjeros.',
  },
];
```

En la vista se recorre con `map` para crear una tarjeta por cada gusto:

```tsx
{likes.map((item) => (
  <View key={item.title} style={styles.card}>
    <Text style={styles.cardTitle}>{item.title}</Text>
    <Text style={styles.cardText}>{item.description}</Text>
  </View>
))}
```

## Comandos

```bash
npm install
npm run start
npm run web
npm run lint
```

## Fuentes consultadas

- React Native Docs: https://reactnative.dev/docs/intro-react-native-components
- React Native TypeScript: https://reactnative.dev/docs/typescript
- React Native Performance: https://reactnative.dev/docs/performance
- Expo Router: https://docs.expo.dev/router/introduction/
