🛒 Mi Carrito App

Aplicación móvil desarrollada como parte de una prueba técnica, centrada en la gestión de estado global, navegación fluida y la extensión de capacidades mediante módulos nativos (Bridge).

🚀 Instrucciones de Instalación
1️⃣ Clonar el repositorio
git clone [TU_URL_DE_GITHUB]
cd mi-carrito-app
2️⃣ Instalar dependencias
npm install
3️⃣ Ejecutar la aplicación
npx expo run:android

⚠️ Nota: Asegúrate de tener el Android SDK configurado.
Si el comando falla, verifica la ruta de ANDROID_HOME en el archivo local.properties dentro de la carpeta android/.

🏗️ Arquitectura del Proyecto

El proyecto sigue una estructura modular basada en Clean Architecture, priorizando la separación de responsabilidades y la mantenibilidad del código.

🔹 data/stores/

Gestión de estado centralizado con Redux Toolkit, facilitando la trazabilidad de acciones en el carrito.

🔹 hooks/

Encapsulan la lógica de negocio y abstraen la comunicación con la API.

🔹 core/native/

Capa dedicada a la comunicación con código nativo, evitando dependencias directas desde la UI.

🔹 navigation/

Gestión de navegación tipada mediante React Navigation.

📱 Implementación de Módulo Nativo (Bridge)

Para extender las capacidades nativas de la aplicación, se implementó un módulo de Toast personalizado usando Kotlin.

🔹 Lógica Nativa

ToastModule.kt

ToastPackage.kt

Se encargan de exponer el módulo al puente de React Native.

🔹 Registro del Módulo

El módulo se integra modificando manualmente el método:

getPackages()

en:

MainApplication.kt
🔹 Bridge

La comunicación se abstrae en:

ToastModule.ts

Esto permite disparar notificaciones nativas de Android desde cualquier componente de la UI de forma asíncrona.

🤖 Uso de IA

Durante el desarrollo se utilizó Gemini como copiloto técnico para:

🧩 Diseño de Arquitectura
Estructurar la aplicación siguiendo principios SOLID y Clean Architecture.

🔌 Implementación del Bridge
Guía técnica para crear, registrar y comunicar módulos nativos en Kotlin dentro de un entorno Expo.

🛠️ Resolución de Errores
Diagnóstico y solución de problemas de compilación en Gradle, especialmente en la configuración del Android SDK.

✅ Validación
Cada componente fue verificado mediante:

compilaciones exitosas con npx expo run:android

pruebas de flujo de usuario en el emulador.

✅ Características Principales

✔ Gestión global del carrito con Redux Toolkit
✔ Navegación tipada y fluida
✔ Integración de módulo nativo Android
✔ Arquitectura escalable y mantenible
✔ Separación clara de responsabilidades
