// RapidExpress El Salvador
use('rapidexpress_parcial3');

// 1. Clientes por nombre
db.clientes.find({ "nombre_completo": /^Ana/i, "activo": true });

// 2. Cliente por DUI
db.clientes.find({ "dui": "00000001-0" });

// 3. Clientes por departamento
db.clientes.find({ "direccion.departamento": "San Salvador" });

// 4. Clientes por municipio
db.clientes.find({ "direccion.municipio": "Santa Tecla" });

// 5. Envío por código de rastreo
db.envios.find({ "codigo_rastreo": "RE-DEMO-0001" });

// 6. Envíos por estado
db.envios.find({ "estado": "pendiente" });

// 7. Envíos por rango de fechas
db.envios.find({ "fecha_envio": { "$gte": new Date("2026-11-01T00:00:00.000Z"), "$lt": new Date("2026-12-01T00:00:00.000Z") } });

// 8. Envíos por departamento de destino
db.envios.find({ "direccion_destino.departamento": "La Libertad" });

// 9. Envíos por repartidor
db.envios.find({ "id_repartidor_asignado": ObjectId("020000000000000000000001") });

// 10. Envíos por cliente
db.envios.find({ "id_cliente": ObjectId("010000000000000000000001") });

// 11. Repartidores por nombre
db.repartidores.find({ "nombre": /^Pedro/i });

// 12. Repartidores por zona asignada
db.repartidores.find({ "zonas_asignadas": { "$elemMatch": { "departamento": "Santa Ana", "municipio": "Santa Ana" } } });

// 13. Repartidores activos
db.repartidores.find({ "activo": true });

// 14. Repartidores inactivos
db.repartidores.find({ "activo": false });

// 15. Rutas por departamento
db.rutas.find({ "departamentos_cubiertos": "La Libertad" });

// 16. Rutas por repartidor asignado
db.rutas.find({ "id_repartidor_asignado": ObjectId("020000000000000000000001") });

// 17. Rutas disponibles
db.rutas.find({ "disponible": true });

// 18. Pagos por estado
db.pagos.find({ "estado": "aprobado" });

// 19. Pagos por método
db.pagos.find({ "metodo": "contra entrega" });

// 20. Pagos por cliente mediante sus envíos
db.pagos.aggregate([ { "$lookup": { "from": "envios", "localField": "id_envio", "foreignField": "_id", "as": "envio" } }, { "$unwind": "$envio" }, { "$match": { "envio.id_cliente": ObjectId("010000000000000000000001") } }, { "$project": { "_id": 1, "id_envio": 1, "monto": 1, "moneda": 1, "estado": 1, "cliente": "$envio.id_cliente" } } ]);

// 21. Reporte de envíos por cliente
db.envios.aggregate([ { "$group": { "_id": "$id_cliente", "cantidad": { "$sum": 1 } } }, { "$lookup": { "from": "clientes", "localField": "_id", "foreignField": "_id", "as": "cliente" } }, { "$unwind": "$cliente" }, { "$project": { "_id": 0, "cliente": "$cliente.nombre_completo", "cantidad": 1 } }, { "$sort": { "cliente": 1 } } ]);

// 22. Reporte de envíos por repartidor
db.envios.aggregate([ { "$group": { "_id": "$id_repartidor_asignado", "cantidad": { "$sum": 1 } } }, { "$lookup": { "from": "repartidores", "localField": "_id", "foreignField": "_id", "as": "repartidor" } }, { "$unwind": "$repartidor" }, { "$project": { "_id": 0, "repartidor": "$repartidor.nombre", "cantidad": 1 } }, { "$sort": { "repartidor": 1 } } ]);

// 23. Reporte de entregados por fecha real de entrega
db.envios.aggregate([ { "$match": { "estado": "entregado" } }, { "$project": { "entrega": { "$arrayElemAt": [ { "$filter": { "input": "$historial_estados", "as": "h", "cond": { "$eq": [ "$$h.estado", "entregado" ] } } }, -1 ] } } }, { "$group": { "_id": { "$dateToString": { "format": "%Y-%m-%d", "date": "$entrega.fecha_cambio", "timezone": "America/El_Salvador" } }, "cantidad": { "$sum": 1 } } }, { "$sort": { "_id": 1 } } ]);

// 24. Reporte de envíos pendientes por ruta
db.envios.aggregate([ { "$match": { "estado": "pendiente" } }, { "$group": { "_id": "$id_ruta", "cantidad": { "$sum": 1 } } }, { "$lookup": { "from": "rutas", "localField": "_id", "foreignField": "_id", "as": "ruta" } }, { "$unwind": "$ruta" }, { "$project": { "_id": 0, "ruta": "$ruta.nombre", "cantidad": 1 } }, { "$sort": { "ruta": 1 } } ]);

// 25. Envíos operativos con más de cinco días sin entregar
db.envios.find({ "estado": { "$in": [ "pendiente", "en ruta" ] }, "fecha_envio": { "$lt": new Date("2026-11-28T00:00:00.000Z") } });

// 26. Auditoría de un cliente
db.auditoria.find({ "coleccion": "clientes", "id_documento": ObjectId("010000000000000000000001") });

// 27. Precondición para eliminar un cliente: envíos abiertos
db.envios.find({ "id_cliente": ObjectId("010000000000000000000001"), "estado": { "$in": [ "pendiente", "en ruta" ] } });

// 28. Envíos que pueden cancelarse
db.envios.find({ "estado": "pendiente" });

