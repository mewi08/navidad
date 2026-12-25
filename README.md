# Carta Interactiva y Minijuego

Proyecto web interactivo construido con HTML, CSS, JavaScript y Bootstrap, ejecutado mediante un servidor local en Python puro (sin necesidad de instalar librerías externas) que asigna un puerto libre y abre el navegador automáticamente.

---

## Requisitos previos

- **Python 3.13** (o superior) instalado en tu computadora.
- **Git** instalado.
- Un navegador web moderno (Google Chrome, Microsoft Edge, Firefox, etc.).

---

## Paso 1: Descargar e instalar Python 3.13

1. Ingresa a la página oficial de descargas de Python: [python.org/downloads](https://python.org).
2. Descarga el instalador de **Python 3.13.x** para Windows.
3. Ejecuta el archivo descargado (`.exe`).
4. **MUY IMPORTANTE:** En la primera ventana del instalador, marca la casilla inferior que dice:
   - **`Add python.exe to PATH`**
5. Haz clic en **Install Now** y espera a que finalice la instalación.

---

## Paso 2: ¿Qué hacer si Python no está en el PATH?

Si ya tenías Python instalado pero al abrir `ABRIR_CARTA.bat` la ventana se cierra de inmediato o aparece _"python no se reconoce como un comando interno o externo"_, sigue una de estas dos opciones en Windows:

### Opción rápida (Recomendada): Reparar desde el instalador

1. Vuelve a ejecutar el instalador de Python 3.13 (`.exe`).
2. Selecciona **Modify**.
3. Haz clic en **Next** hasta llegar a _Advanced Options_.
4. Marca la casilla **Add Python to environment variables** y haz clic en **Install**.

### Opción manual: Agregarlo a las Variables de Entorno

1. Presiona la tecla **Windows**, escribe `variables de entorno` y abre **Editar las variables de entorno del sistema**.
2. Haz clic en el botón **Variables de entorno...** (abajo a la derecha).
3. En **Variables del usuario** (o _Variables del sistema_), busca y selecciona **`Path`** y haz clic en **Editar**.
4. Haz clic en **Nuevo** y agrega estas dos rutas (cambia `TuUsuario` por el nombre de tu usuario de Windows):
   ```text
   C:\Users\TuUsuario\AppData\Local\Programs\Python\Python313\
   C:\Users\TuUsuario\AppData\Local\Programs\Python\Python313\Scripts\
   ```
5. Haz clic en **Aceptar** en todas las ventanas.

---

## Paso 3: Clonar y abrir la carta

1. **Clona el repositorio** desde tu terminal:
   ```cmd
   git clone https://github.com/mewi08/navidad.git
   ```

2. **Inicia el servidor** eligiendo cualquiera de estas dos formas:
   - **Opción A (Archivo automático):** Entra a la carpeta `navidad` y haz doble clic sobre **`ABRIR_CARTA.bat`**.
   - **Opción B (Por comandos):** Ejecuta en la terminal:
     ```cmd
     cd navidad
     python server.py
     ```

3. Se abrirá una ventana negra de consola con el mensaje `Carta abierta en http://localhost:PUERTO` y **tu navegador abrirá la carta automáticamente**.
