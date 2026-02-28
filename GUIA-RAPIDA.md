# 🚀 GUÍA RÁPIDA - Inversiones B/L

## 📍 INICIO RÁPIDO

### 1. ENTRAR AL SISTEMA
```
🌐 URL: localhost:3000/login (o tu URL)
📧 Email: admin@inversionesbl.com
🔑 Password: admin123
```

### 2. CREAR TU PRIMER ENVÍO
```
1. Click "Envíos" (menú izquierdo)
2. Click botón azul "Nuevo Envío"
3. Llenar formulario:
   - Cliente: "Ejemplo S.A."
   - Conductor: Seleccionar uno
   - Origen: "Tegucigalpa"
   - Destino: "San Pedro Sula"
   - Fecha: Seleccionar del calendario
   - Peso: "1,500 kg"
   - Valor: "$5,000"
4. Click "Crear Envío"
5. ✅ ¡Listo! Tu envío está creado
```

---

## 🎯 ACCIONES PRINCIPALES

### ENVÍOS
| Acción | Cómo hacerlo |
|--------|-------------|
| Crear | Click "Nuevo Envío" → Llenar → "Crear Envío" |
| Buscar | Escribir en barra de búsqueda |
| Filtrar | Selector "Filtrar por estado" |
| Cambiar estado | Click en badge de color → Seleccionar nuevo |
| Eliminar | Click ícono 🗑️ → Confirmar |

### FLOTA
| Acción | Cómo hacerlo |
|--------|-------------|
| Agregar | Click "Agregar Vehículo" → Llenar → "Agregar" |
| Ver estadísticas | Ver 4 tarjetas superiores |
| Buscar | Escribir marca/modelo/placas |
| Eliminar | Click ícono 🗑️ → Confirmar |

### DASHBOARD
| Elemento | Qué muestra |
|----------|-------------|
| Card verde | Envíos activos (en tránsito) |
| Card azul | Vehículos disponibles |
| Card rojo | Envíos urgentes |
| Card morado | Entregas programadas hoy |
| Card verde esmeralda | Ingresos del día |
| Lista | Próximos 4 envíos |
| Botones | Acciones rápidas (crean/navegan) |

---

## 🔍 BÚSQUEDA Y FILTROS

### Búsqueda en Envíos
```
Busca en: ID, Cliente, Origen, Destino
Ejemplo: Escribe "San Pedro Sula" → Muestra envíos a/desde San Pedro Sula
```

### Filtros de Estado
```
- "Todos los estados" → Muestra todo
- "Urgente" → Solo urgentes
- "En tránsito" → Solo en camino
- "Programado" → Solo programados
- "Entregado" → Solo completados
```

---

## 📊 ESTADÍSTICAS

### ¿Cómo se calculan?

**Envíos Activos:**
```
Cuenta todos los envíos con status = "En tránsito"
```

**Flota Disponible:**
```
Cuenta todos los vehículos con status = "Disponible"
```

**Urgentes:**
```
Cuenta todos los envíos con status = "Urgente"
```

**Entregas Hoy:**
```
Cuenta envíos donde fecha = hoy
```

**Ingresos Hoy:**
```
Suma el valor de todos los envíos de hoy
Ejemplo: Envío 1 ($5,000) + Envío 2 ($3,000) = $8,000
```

---

## 🎨 CÓDIGOS DE COLOR

### Estados de Envío
- 🔴 **Rojo** = Urgente
- 🟢 **Verde** = En tránsito
- 🔵 **Azul** = Programado
- ⚫ **Gris** = Entregado

### Estados de Vehículo
- 🟢 **Verde** = Disponible
- 🔵 **Azul** = En ruta
- 🟠 **Naranja** = Mantenimiento

### Estados de Conductor
- 🟢 **Verde** = Disponible
- 🔵 **Azul** = En ruta
- 🟠 **Naranja** = Descanso

---

## 💡 TIPS Y TRUCOS

### 1. Cambiar estado rápidamente
```
En lugar de editar, click directamente en el badge de estado
Ejemplo: Click en badge "Programado" → Selecciona "En tránsito"
```

### 2. Ver solo lo que necesitas
```
Usa los filtros para enfocarte:
- Cliente busca envíos urgentes → Filtro "Urgente"
- Mecánico busca vehículos → Filtro "Mantenimiento"
```

### 3. Acciones rápidas
```
En Dashboard, usa los 4 botones de acciones rápidas
En lugar de ir al menú → Click directo en acción
```

### 4. Stats clickeables
```
En Dashboard, las tarjetas de estadísticas son clickeables:
- Click en "Envíos Activos" → Va a Envíos
- Click en "Flota" → Va a Flota
```

### 5. Ordenamiento automático
```
En Dashboard, los próximos envíos se ordenan por fecha
El más cercano aparece primero
```

---

## ⚠️ SOLUCIÓN DE PROBLEMAS

### "No veo mis datos después de recargar"
```
✅ NORMAL: Los datos están en localStorage del navegador
Si borras cookies/caché, se pierden los datos
Solución: No borrar caché o usar base de datos real
```

### "No puedo entrar con otro usuario"
```
✅ DISEÑO: Solo el admin puede entrar
Email: admin@inversionesbl.com
Password: admin123
```

### "La tabla está vacía"
```
✅ NORMAL: Datos iniciales limitados
Solución: Crear nuevos envíos/vehículos manualmente
```

### "No aparece la notificación"
```
✅ REVISAR: Componente Toaster debe estar en App.tsx
Debe estar presente: <Toaster position="top-right" />
```

### "Los gráficos no se ven"
```
✅ REVISAR: Paquete recharts debe estar instalado
En caso de error, reinstalar: npm install recharts
```

---

## 🔐 SEGURIDAD

### Datos locales
```
⚠️ IMPORTANTE: 
Los datos se guardan en el navegador (localStorage)
NO son seguros para datos sensibles o producción
Para producción real, usar base de datos (Supabase, MySQL, etc.)
```

### Autenticación
```
⚠️ IMPORTANTE:
El login es básico (solo validación frontend)
Para producción real, implementar:
- Backend con autenticación JWT
- Encriptación de contraseñas
- Sesiones seguras
```

---

## 📱 RESPONSIVE

### Dispositivos soportados
```
✅ Desktop (1920x1080 y superior)
✅ Laptop (1366x768)
✅ Tablet (768x1024)
⚠️ Mobile (parcial, mejor usar desktop)
```

### Recomendación
```
Para mejor experiencia, usar en pantallas ≥ 1366px
El sidebar se puede colapsar en móviles (futuro)
```

---

## 🎓 TÉRMINOS CLAVE

| Término | Significado |
|---------|-------------|
| **localStorage** | Almacenamiento del navegador |
| **CRUD** | Create, Read, Update, Delete |
| **Badge** | Etiqueta de color con estado |
| **Modal** | Ventana emergente |
| **Dropdown** | Lista desplegable |
| **Toast** | Notificación temporal |
| **Card** | Tarjeta con información |
| **Sidebar** | Menú lateral |
| **Dashboard** | Panel de control |

---

## 📈 PRÓXIMOS PASOS

### Mejoras sugeridas
1. ✅ Editar envíos (actualmente solo crear/eliminar)
2. ✅ Ver detalles completos en modal
3. ✅ Exportar reportes a PDF
4. ✅ Sistema de permisos por rol
5. ✅ Integrar base de datos real
6. ✅ Notificaciones en tiempo real
7. ✅ App móvil nativa
8. ✅ Seguimiento GPS
9. ✅ Firma digital de entregas
10. ✅ Portal para clientes

---

## 🆘 SOPORTE

### ¿Necesitas ayuda?

**Para desarrollo:**
- Revisa DOCUMENTACION.md (guía completa)
- Revisa RESUMEN-EJECUTIVO.md (explicación técnica)
- Revisa el código con comentarios explicativos

**Para usuarios:**
- Esta guía rápida
- Video tutorial (si existe)
- Manual de usuario (crear según necesidad)

---

## 📋 CHECKLIST DE USO DIARIO

### Al iniciar el día:
- [ ] Entrar al sistema
- [ ] Revisar Dashboard (estadísticas del día)
- [ ] Ver envíos urgentes (filtro "Urgente")
- [ ] Verificar flota disponible

### Durante el día:
- [ ] Crear nuevos envíos según lleguen
- [ ] Actualizar estados (Programado → En tránsito → Entregado)
- [ ] Agregar nuevos clientes si es necesario
- [ ] Registrar nuevos conductores

### Al finalizar el día:
- [ ] Revisar envíos entregados
- [ ] Ver reportes del día
- [ ] Verificar ingresos
- [ ] Cerrar sesión

---

## 🎯 CASOS DE USO COMUNES

### Llega un cliente nuevo
```
1. Ir a "Clientes"
2. Click "Nuevo Cliente"
3. Llenar datos
4. Guardar
5. Crear envío seleccionando ese cliente
```

### Contratas un conductor
```
1. Ir a "Conductores"
2. Click "Nuevo Conductor"
3. Llenar datos (licencia, experiencia)
4. Guardar
5. Asignar vehículo
```

### Compras un vehículo
```
1. Ir a "Flota"
2. Click "Agregar Vehículo"
3. Llenar datos (marca, modelo, placas)
4. Guardar
5. Aparece como "Disponible"
```

### Envío completado
```
1. Ir a "Envíos"
2. Buscar el envío por ID
3. Click en badge de estado
4. Seleccionar "Entregado"
5. ✅ Queda registrado como completado
```

### Ver rendimiento del mes
```
1. Ir a "Reportes"
2. Ver gráfico "Envíos por mes"
3. Ver gráfico "Ingresos por mes"
4. Analizar tendencias
5. Exportar PDF si necesitas presentar
```

---

**¡Todo listo para usar Inversiones B/L!** 🚛✅

