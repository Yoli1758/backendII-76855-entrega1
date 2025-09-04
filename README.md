
# Yesport 
"*Este es un proyecto de Backend2 que utiliza express, Mongoose, handlebars passport JWT para el sistetema de Login y Generación
de token*"

--- 
## 🛠️ Tecnologias utilizadas
- **MongoDB**: Base de datos 
---

## 📂 Estructura del proyecto
📂 src
┣ 📂 config
┃ ┣ 📂 auth
┃ ┃ ┗─ passport.js
┃ ┣ 📂 db
┃ ┃ ┣─ db.config.js
┃ ┃ ┗─ config.js
┣ 📂 middleware
┃ ┗─ auth.middleware.js
┣ 📂 models
┃ ┣─ car.model.js
┃ ┗─ user.model.js
┣ 📂 public
┃ ┣ 📂 img
┃ ┃ ┣─ cerrar_sesion_2.png
┃ ┃ ┗─ yesport_logo.jpg
┃ ┗─ styles.css
┣ 📂 router
┃ ┣─ admin.router.js
┃ ┣─ auth.roter.js
┃ ┣─ profile.router.js
┃ ┗─ views.router.js
┣ 📂 utils
┃ ┣─ crypto.js
┃ ┗─ jwt.js
┣ 📂 views
┃ ┣ 📂 layouts
┃ ┃ ┗─ main.handlebars
┃ ┣ 📂 partials
┃ ┃ ┗─ navbar.handlebars
┃ ┣─ admin.handlebars
┃ ┣─ failregister.handlebars
┃ ┣─ home.handlebars
┃ ┣─ login.handlebars
┃ ┣─ products.handlebars
┃ ┣─ profile.handlebars
┃ ┗─ register.handlebars
┗─ app.js

📂 Entrega1 root
┣─ .env
┣─ .gitignore
┣─ package.json
┗─ README.md

---
## 🚀 Instalación

Sigue estos pasos para configurar el proyecto en tu máquina local:

### Clona el repositorio
```bash
git clone https://github.com/Yoli1758/backendII-76855-entrega1.git
cd entrega1

instala dependecias
npm init -y
npm install
Ejecuta el proyecto
npm run dev


```

# Caracteristicas
. Gestion de usuarios con MongoDB


📞 **Contacto**

Autor: Espinoza Yolimar

Email: yolimar.espinoza868ar@gmail.com

GitHub: Yoli1758


[<img src="src/public/img/yesport_logo.jpg" width="50" />]