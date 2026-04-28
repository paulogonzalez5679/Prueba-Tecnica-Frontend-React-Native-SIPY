# Wallet Users (SIPY)

App React Native (Expo) con TypeScript: listado de usuarios (Random User API), favoritos, detalle, teléfono local y selección ordenada por apellido.

## Requisitos

- Node.js 20+ recomendado.
- npm 10+.
- Expo Go en tu celular (opcional, para probar en dispositivo fisico).
- Para emuladores:
  - Android Studio (Android Emulator).
  - Xcode (solo macOS, para iOS Simulator).

## Configuracion inicial

1. Clona el repositorio.
2. Instala dependencias:

```bash
npm install
```

3. (Opcional) configura variables de entorno:

```bash
cp .env.example .env
```

Si necesitas otro endpoint, ajusta `EXPO_PUBLIC_USERS_API_URL` en `.env`.

## Como ejecutar (todas las formas)

### 1) Inicio general con Expo

```bash
npm start
```

Esto levanta Metro/Expo Dev Tools y desde ahi puedes abrir en:

- `a` para Android.
- `i` para iOS.
- `w` para Web.
- QR para Expo Go en celular.

### 2) Ejecutar directo por plataforma

```bash
npm run android
```

```bash
npm run ios
```

```bash
npm run web
```

## Ejecucion en dispositivo fisico (Expo Go)

1. Corre `npm start`.
2. Abre Expo Go en el telefono.
3. Escanea el QR de la terminal/Expo Dev Tools.
4. Asegurate de estar en la misma red Wi-Fi.

## Scripts disponibles

- `npm start` - inicia Expo/Metro.
- `npm run android` - abre app en Android.
- `npm run ios` - abre app en iOS.
- `npm run web` - abre app en navegador.
- `npm test` - corre tests unitarios (logica de seleccion ordenada).
- `npm run format` - ejecuta Prettier sobre `src/` y `App.tsx`.

## Solucion de problemas comunes

### Error: Cannot find module 'babel-preset-expo'

Instala dependencias y reinicia Expo limpiando cache:

```bash
npm install
npm start -c
```

### Cache de Metro o build inconsistente

```bash
npm start -c
```

### El celular no conecta con Expo

- Verifica que PC y celular esten en la misma red.
- Desactiva VPN temporalmente.
- Reinicia Expo (`Ctrl + C` y luego `npm start`).

## Flujo recomendado de desarrollo

1. `npm install`
2. `npm start`
3. Probar en Web o emulador (`w`, `a`, `i`)
4. Ejecutar tests con `npm test`
5. Formatear con `npm run format`

## Stack y arquitectura

- **Expo**, React Navigation, **TanStack Query**, **Zustand** (estado local de usuario: favoritos, selección, teléfonos).
- **Zod** — validación en runtime de la respuesta de la API y del modelo `UserListItem`.
- **@shopify/flash-list** — lista principal de cards (mejor virtualización que `FlatList` en listas largas).
- **Estructura por feature**: `src/features/users/` (`api`, `components`, `hooks`, `lib`, `screens`, `store`, `types`); UI genérica en `src/shared/`.
- **Errores**: `reportError` centralizado + `ErrorBoundary` en la raíz; errores de queries/mutations también se reportan vía `QueryCache` / `MutationCache` de TanStack Query.
