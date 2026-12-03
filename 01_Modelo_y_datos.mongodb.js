// RapidExpress El Salvador
use('rapidexpress_parcial3');

const esquemas = {
  "clientes": {
    "bsonType": "object",
    "required": [
      "_id",
      "nombre_completo",
      "dui",
      "telefono",
      "correo",
      "direccion",
      "activo",
      "meta"
    ],
    "properties": {
      "_id": {
        "bsonType": "objectId"
      },
      "nombre_completo": {
        "bsonType": "string",
        "minLength": 1
      },
      "dui": {
        "bsonType": "string",
        "pattern": "^[0-9]{8}-[0-9]$"
      },
      "telefono": {
        "bsonType": "string",
        "minLength": 1
      },
      "correo": {
        "bsonType": "string",
        "minLength": 1
      },
      "direccion": {
        "bsonType": "object",
        "required": [
          "departamento",
          "municipio",
          "colonia",
          "detalle"
        ],
        "properties": {
          "departamento": {
            "bsonType": "string",
            "minLength": 1
          },
          "municipio": {
            "bsonType": "string",
            "minLength": 1
          },
          "colonia": {
            "bsonType": "string",
            "minLength": 1
          },
          "detalle": {
            "bsonType": "string",
            "minLength": 1
          }
        },
        "additionalProperties": false
      },
      "activo": {
        "bsonType": "bool"
      },
      "meta": {
        "bsonType": "object",
        "required": [
          "creado_en",
          "creado_por",
          "actualizado_en",
          "actualizado_por"
        ],
        "properties": {
          "creado_en": {
            "bsonType": "date"
          },
          "creado_por": {
            "bsonType": "string",
            "minLength": 1
          },
          "actualizado_en": {
            "bsonType": "date"
          },
          "actualizado_por": {
            "bsonType": "string",
            "minLength": 1
          }
        },
        "additionalProperties": false
      }
    },
    "additionalProperties": false
  },
  "repartidores": {
    "bsonType": "object",
    "required": [
      "_id",
      "nombre",
      "licencia",
      "telefono",
      "zonas_asignadas",
      "activo",
      "meta"
    ],
    "properties": {
      "_id": {
        "bsonType": "objectId"
      },
      "nombre": {
        "bsonType": "string",
        "minLength": 1
      },
      "licencia": {
        "bsonType": "string",
        "minLength": 1
      },
      "telefono": {
        "bsonType": "string",
        "minLength": 1
      },
      "zonas_asignadas": {
        "bsonType": "array",
        "items": {
          "bsonType": "object",
          "required": [
            "departamento",
            "municipio"
          ],
          "properties": {
            "departamento": {
              "bsonType": "string",
              "minLength": 1
            },
            "municipio": {
              "bsonType": "string",
              "minLength": 1
            }
          },
          "additionalProperties": false
        },
        "minItems": 1
      },
      "activo": {
        "bsonType": "bool"
      },
      "meta": {
        "bsonType": "object",
        "required": [
          "creado_en",
          "creado_por",
          "actualizado_en",
          "actualizado_por"
        ],
        "properties": {
          "creado_en": {
            "bsonType": "date"
          },
          "creado_por": {
            "bsonType": "string",
            "minLength": 1
          },
          "actualizado_en": {
            "bsonType": "date"
          },
          "actualizado_por": {
            "bsonType": "string",
            "minLength": 1
          }
        },
        "additionalProperties": false
      }
    },
    "additionalProperties": false
  },
  "rutas": {
    "bsonType": "object",
    "required": [
      "_id",
      "nombre",
      "departamentos_cubiertos",
      "municipios_cubiertos",
      "id_repartidor_asignado",
      "kilometraje_aproximado",
      "tiempo_estimado_minutos",
      "disponible",
      "meta"
    ],
    "properties": {
      "_id": {
        "bsonType": "objectId"
      },
      "nombre": {
        "bsonType": "string",
        "minLength": 1
      },
      "departamentos_cubiertos": {
        "bsonType": "array",
        "items": {
          "bsonType": "string",
          "minLength": 1
        },
        "minItems": 1
      },
      "municipios_cubiertos": {
        "bsonType": "array",
        "items": {
          "bsonType": "string",
          "minLength": 1
        },
        "minItems": 1
      },
      "id_repartidor_asignado": {
        "bsonType": [
          "objectId",
          "null"
        ]
      },
      "kilometraje_aproximado": {
        "bsonType": [
          "double",
          "int",
          "long",
          "decimal"
        ],
        "minimum": 0
      },
      "tiempo_estimado_minutos": {
        "bsonType": [
          "double",
          "int",
          "long",
          "decimal"
        ],
        "minimum": 0
      },
      "disponible": {
        "bsonType": "bool"
      },
      "meta": {
        "bsonType": "object",
        "required": [
          "creado_en",
          "creado_por",
          "actualizado_en",
          "actualizado_por"
        ],
        "properties": {
          "creado_en": {
            "bsonType": "date"
          },
          "creado_por": {
            "bsonType": "string",
            "minLength": 1
          },
          "actualizado_en": {
            "bsonType": "date"
          },
          "actualizado_por": {
            "bsonType": "string",
            "minLength": 1
          }
        },
        "additionalProperties": false
      }
    },
    "additionalProperties": false
  },
  "envios": {
    "bsonType": "object",
    "required": [
      "_id",
      "id_cliente",
      "codigo_rastreo",
      "fecha_envio",
      "direccion_destino",
      "peso_kg",
      "costo",
      "moneda",
      "estado",
      "id_repartidor_asignado",
      "id_ruta",
      "historial_estados",
      "meta"
    ],
    "properties": {
      "_id": {
        "bsonType": "objectId"
      },
      "id_cliente": {
        "bsonType": "objectId"
      },
      "codigo_rastreo": {
        "bsonType": "string",
        "minLength": 1
      },
      "fecha_envio": {
        "bsonType": "date"
      },
      "direccion_destino": {
        "bsonType": "object",
        "required": [
          "departamento",
          "municipio",
          "colonia",
          "detalle"
        ],
        "properties": {
          "departamento": {
            "bsonType": "string",
            "minLength": 1
          },
          "municipio": {
            "bsonType": "string",
            "minLength": 1
          },
          "colonia": {
            "bsonType": "string",
            "minLength": 1
          },
          "detalle": {
            "bsonType": "string",
            "minLength": 1
          }
        },
        "additionalProperties": false
      },
      "peso_kg": {
        "bsonType": [
          "double",
          "int",
          "long",
          "decimal"
        ],
        "minimum": 0,
        "exclusiveMinimum": true
      },
      "costo": {
        "bsonType": "decimal",
        "minimum": 0
      },
      "moneda": {
        "bsonType": "string",
        "enum": [
          "USD"
        ]
      },
      "estado": {
        "bsonType": "string",
        "enum": [
          "pendiente",
          "en ruta",
          "entregado",
          "devuelto",
          "cancelado"
        ]
      },
      "id_repartidor_asignado": {
        "bsonType": [
          "objectId",
          "null"
        ]
      },
      "id_ruta": {
        "bsonType": [
          "objectId",
          "null"
        ]
      },
      "historial_estados": {
        "bsonType": "array",
        "items": {
          "bsonType": "object",
          "required": [
            "estado",
            "fecha_cambio",
            "ubicacion",
            "comentario",
            "usuario"
          ],
          "properties": {
            "estado": {
              "bsonType": "string",
              "enum": [
                "pendiente",
                "en ruta",
                "entregado",
                "devuelto",
                "cancelado"
              ]
            },
            "fecha_cambio": {
              "bsonType": "date"
            },
            "ubicacion": {
              "bsonType": "string",
              "minLength": 1
            },
            "comentario": {
              "bsonType": "string",
              "minLength": 1
            },
            "usuario": {
              "bsonType": "string",
              "minLength": 1
            }
          },
          "additionalProperties": false
        },
        "minItems": 1
      },
      "meta": {
        "bsonType": "object",
        "required": [
          "creado_en",
          "creado_por",
          "actualizado_en",
          "actualizado_por"
        ],
        "properties": {
          "creado_en": {
            "bsonType": "date"
          },
          "creado_por": {
            "bsonType": "string",
            "minLength": 1
          },
          "actualizado_en": {
            "bsonType": "date"
          },
          "actualizado_por": {
            "bsonType": "string",
            "minLength": 1
          }
        },
        "additionalProperties": false
      }
    },
    "additionalProperties": false
  },
  "pagos": {
    "bsonType": "object",
    "required": [
      "_id",
      "id_envio",
      "monto",
      "moneda",
      "metodo",
      "fecha",
      "estado",
      "meta"
    ],
    "properties": {
      "_id": {
        "bsonType": "objectId"
      },
      "id_envio": {
        "bsonType": "objectId"
      },
      "monto": {
        "bsonType": "decimal",
        "minimum": 0
      },
      "moneda": {
        "bsonType": "string",
        "enum": [
          "USD"
        ]
      },
      "metodo": {
        "bsonType": "string",
        "enum": [
          "tarjeta",
          "efectivo",
          "contra entrega"
        ]
      },
      "fecha": {
        "bsonType": "date"
      },
      "estado": {
        "bsonType": "string",
        "enum": [
          "pendiente",
          "aprobado",
          "fallido"
        ]
      },
      "meta": {
        "bsonType": "object",
        "required": [
          "creado_en",
          "creado_por",
          "actualizado_en",
          "actualizado_por"
        ],
        "properties": {
          "creado_en": {
            "bsonType": "date"
          },
          "creado_por": {
            "bsonType": "string",
            "minLength": 1
          },
          "actualizado_en": {
            "bsonType": "date"
          },
          "actualizado_por": {
            "bsonType": "string",
            "minLength": 1
          }
        },
        "additionalProperties": false
      }
    },
    "additionalProperties": false
  },
  "auditoria": {
    "bsonType": "object",
    "required": [
      "_id",
      "coleccion",
      "id_documento",
      "accion",
      "fecha",
      "usuario",
      "detalle"
    ],
    "properties": {
      "_id": {
        "bsonType": "objectId"
      },
      "coleccion": {
        "bsonType": "string",
        "enum": [
          "clientes",
          "repartidores",
          "rutas",
          "envios",
          "pagos"
        ]
      },
      "id_documento": {
        "bsonType": "objectId"
      },
      "accion": {
        "bsonType": "string",
        "enum": [
          "crear",
          "actualizar",
          "eliminar_logico",
          "cambiar_estado"
        ]
      },
      "fecha": {
        "bsonType": "date"
      },
      "usuario": {
        "bsonType": "string",
        "minLength": 1
      },
      "detalle": {
        "bsonType": "string",
        "minLength": 1
      }
    },
    "additionalProperties": false
  }
};

for (const [nombre, esquema] of Object.entries(esquemas)) {
  if (!db.getCollectionNames().includes(nombre)) {
    db.createCollection(nombre, {validator: {$jsonSchema: esquema}, validationLevel: 'strict', validationAction: 'error'});
  }
}
db.clientes.createIndex({"dui": 1}, {"name": "dui_unico", "unique": true});
db.clientes.createIndex({"nombre_completo": 1}, {"name": "cliente_nombre"});
db.clientes.createIndex({"direccion.departamento": 1, "direccion.municipio": 1}, {"name": "cliente_departamento_municipio"});
db.clientes.createIndex({"direccion.municipio": 1}, {"name": "cliente_municipio"});
db.repartidores.createIndex({"licencia": 1}, {"name": "licencia_unica", "unique": true});
db.repartidores.createIndex({"nombre": 1}, {"name": "repartidor_nombre"});
db.repartidores.createIndex({"zonas_asignadas.departamento": 1, "zonas_asignadas.municipio": 1}, {"name": "repartidor_zona"});
db.repartidores.createIndex({"activo": 1}, {"name": "repartidor_activo"});
db.rutas.createIndex({"departamentos_cubiertos": 1}, {"name": "ruta_departamento"});
db.rutas.createIndex({"id_repartidor_asignado": 1, "disponible": 1}, {"name": "ruta_repartidor_disponible"});
db.rutas.createIndex({"disponible": 1}, {"name": "ruta_disponible"});
db.envios.createIndex({"codigo_rastreo": 1}, {"name": "rastreo_unico", "unique": true});
db.envios.createIndex({"id_cliente": 1, "estado": 1}, {"name": "envio_cliente_estado"});
db.envios.createIndex({"id_repartidor_asignado": 1, "fecha_envio": 1}, {"name": "envio_repartidor_fecha"});
db.envios.createIndex({"estado": 1, "fecha_envio": 1}, {"name": "envio_estado_fecha"});
db.envios.createIndex({"fecha_envio": 1}, {"name": "envio_fecha"});
db.envios.createIndex({"direccion_destino.departamento": 1}, {"name": "envio_departamento"});
db.envios.createIndex({"id_ruta": 1, "estado": 1}, {"name": "envio_ruta_estado"});
db.pagos.createIndex({"id_envio": 1}, {"name": "pago_envio"});
db.pagos.createIndex({"estado": 1, "metodo": 1}, {"name": "pago_estado_metodo"});
db.pagos.createIndex({"metodo": 1}, {"name": "pago_metodo"});
db.auditoria.createIndex({"coleccion": 1, "id_documento": 1, "fecha": -1}, {"name": "auditoria_documento"});
db.auditoria.createIndex({"usuario": 1, "fecha": -1}, {"name": "auditoria_usuario_fecha"});

// Datos de clientes
for (const documento of [
  {"_id": ObjectId("010000000000000000000001"), "nombre_completo": "Ana Martínez", "dui": "00000001-0", "telefono": "DEMO-CLIENTE-01", "correo": "cliente1@example.com", "direccion": {"departamento": "San Salvador", "municipio": "San Salvador", "colonia": "Centro", "detalle": "Dirección ficticia A"}, "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("010000000000000000000002"), "nombre_completo": "Carlos López", "dui": "00000002-0", "telefono": "DEMO-CLIENTE-02", "correo": "cliente2@example.com", "direccion": {"departamento": "La Libertad", "municipio": "Santa Tecla", "colonia": "Las Delicias", "detalle": "Dirección ficticia B"}, "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("010000000000000000000003"), "nombre_completo": "María Hernández", "dui": "00000003-0", "telefono": "DEMO-CLIENTE-03", "correo": "cliente3@example.com", "direccion": {"departamento": "Santa Ana", "municipio": "Santa Ana", "colonia": "Centro", "detalle": "Dirección ficticia C"}, "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("010000000000000000000004"), "nombre_completo": "José Ramírez", "dui": "00000004-0", "telefono": "DEMO-CLIENTE-04", "correo": "cliente4@example.com", "direccion": {"departamento": "Sonsonate", "municipio": "Sonsonate", "colonia": "El Ángel", "detalle": "Dirección ficticia D"}, "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("010000000000000000000005"), "nombre_completo": "Sofía Pérez", "dui": "00000005-0", "telefono": "DEMO-CLIENTE-05", "correo": "cliente5@example.com", "direccion": {"departamento": "San Miguel", "municipio": "San Miguel", "colonia": "Ciudad Jardín", "detalle": "Dirección ficticia E"}, "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("010000000000000000000006"), "nombre_completo": "Luis Flores", "dui": "00000006-0", "telefono": "DEMO-CLIENTE-06", "correo": "cliente6@example.com", "direccion": {"departamento": "San Salvador", "municipio": "Soyapango", "colonia": "Las Flores", "detalle": "Dirección ficticia F"}, "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}}
]) {
  db.clientes.updateOne({_id: documento._id}, {$setOnInsert: documento}, {upsert: true});
}

// Datos de repartidores
for (const documento of [
  {"_id": ObjectId("020000000000000000000001"), "nombre": "Pedro Gómez", "licencia": "LIC-DEMO-001", "telefono": "DEMO-REPARTIDOR-01", "zonas_asignadas": [{"departamento": "San Salvador", "municipio": "San Salvador"}, {"departamento": "La Libertad", "municipio": "Santa Tecla"}], "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("020000000000000000000002"), "nombre": "Andrea Morales", "licencia": "LIC-DEMO-002", "telefono": "DEMO-REPARTIDOR-02", "zonas_asignadas": [{"departamento": "Santa Ana", "municipio": "Santa Ana"}, {"departamento": "Sonsonate", "municipio": "Sonsonate"}], "activo": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("020000000000000000000003"), "nombre": "Daniel Rivera", "licencia": "LIC-DEMO-003", "telefono": "DEMO-REPARTIDOR-03", "zonas_asignadas": [{"departamento": "San Miguel", "municipio": "San Miguel"}], "activo": false, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}}
]) {
  db.repartidores.updateOne({_id: documento._id}, {$setOnInsert: documento}, {upsert: true});
}

// Datos de rutas
for (const documento of [
  {"_id": ObjectId("030000000000000000000001"), "nombre": "Ruta Metropolitana", "departamentos_cubiertos": ["San Salvador", "La Libertad"], "municipios_cubiertos": ["San Salvador", "Santa Tecla"], "id_repartidor_asignado": ObjectId("020000000000000000000001"), "kilometraje_aproximado": 65, "tiempo_estimado_minutos": 180, "disponible": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("030000000000000000000002"), "nombre": "Ruta Occidente", "departamentos_cubiertos": ["Santa Ana", "Sonsonate"], "municipios_cubiertos": ["Santa Ana", "Sonsonate"], "id_repartidor_asignado": ObjectId("020000000000000000000002"), "kilometraje_aproximado": 145, "tiempo_estimado_minutos": 360, "disponible": true, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("030000000000000000000003"), "nombre": "Ruta Oriente", "departamentos_cubiertos": ["San Miguel"], "municipios_cubiertos": ["San Miguel"], "id_repartidor_asignado": ObjectId("020000000000000000000003"), "kilometraje_aproximado": 180, "tiempo_estimado_minutos": 420, "disponible": false, "meta": {"creado_en": new Date("2026-11-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-01T12:00:00Z"), "actualizado_por": "operador_demo"}}
]) {
  db.rutas.updateOne({_id: documento._id}, {$setOnInsert: documento}, {upsert: true});
}

// Datos de envios
for (const documento of [
  {"_id": ObjectId("040000000000000000000001"), "id_cliente": ObjectId("010000000000000000000001"), "codigo_rastreo": "RE-DEMO-0001", "fecha_envio": new Date("2026-11-20T12:00:00Z"), "direccion_destino": {"departamento": "San Salvador", "municipio": "San Salvador", "colonia": "Centro", "detalle": "Dirección ficticia A"}, "peso_kg": 1.25, "costo": NumberDecimal("5.50"), "moneda": "USD", "estado": "pendiente", "id_repartidor_asignado": ObjectId("020000000000000000000001"), "id_ruta": ObjectId("030000000000000000000001"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-20T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-20T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-20T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000002"), "id_cliente": ObjectId("010000000000000000000001"), "codigo_rastreo": "RE-DEMO-0002", "fecha_envio": new Date("2026-11-26T12:00:00Z"), "direccion_destino": {"departamento": "La Libertad", "municipio": "Santa Tecla", "colonia": "Las Delicias", "detalle": "Dirección ficticia B"}, "peso_kg": 2.0, "costo": NumberDecimal("6.00"), "moneda": "USD", "estado": "en ruta", "id_repartidor_asignado": ObjectId("020000000000000000000001"), "id_ruta": ObjectId("030000000000000000000001"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-26T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "en ruta", "fecha_cambio": new Date("2026-11-26T14:00:00Z"), "ubicacion": "Santa Tecla", "comentario": "Salida a reparto", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-26T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-26T14:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000003"), "id_cliente": ObjectId("010000000000000000000002"), "codigo_rastreo": "RE-DEMO-0003", "fecha_envio": new Date("2026-11-10T12:00:00Z"), "direccion_destino": {"departamento": "Santa Ana", "municipio": "Santa Ana", "colonia": "Centro", "detalle": "Dirección ficticia C"}, "peso_kg": 2.75, "costo": NumberDecimal("6.50"), "moneda": "USD", "estado": "entregado", "id_repartidor_asignado": ObjectId("020000000000000000000002"), "id_ruta": ObjectId("030000000000000000000002"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-10T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "en ruta", "fecha_cambio": new Date("2026-11-10T14:00:00Z"), "ubicacion": "Santa Ana", "comentario": "Salida a reparto", "usuario": "operador_demo"}, {"estado": "entregado", "fecha_cambio": new Date("2026-11-10T17:00:00Z"), "ubicacion": "Santa Ana", "comentario": "Entrega confirmada", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-10T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-10T17:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000004"), "id_cliente": ObjectId("010000000000000000000002"), "codigo_rastreo": "RE-DEMO-0004", "fecha_envio": new Date("2026-12-01T12:00:00Z"), "direccion_destino": {"departamento": "Sonsonate", "municipio": "Sonsonate", "colonia": "El Ángel", "detalle": "Dirección ficticia D"}, "peso_kg": 3.5, "costo": NumberDecimal("7.00"), "moneda": "USD", "estado": "pendiente", "id_repartidor_asignado": ObjectId("020000000000000000000002"), "id_ruta": ObjectId("030000000000000000000002"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-12-01T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-12-01T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-12-01T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000005"), "id_cliente": ObjectId("010000000000000000000003"), "codigo_rastreo": "RE-DEMO-0005", "fecha_envio": new Date("2026-11-15T12:00:00Z"), "direccion_destino": {"departamento": "San Salvador", "municipio": "San Salvador", "colonia": "Centro", "detalle": "Dirección ficticia A"}, "peso_kg": 0.5, "costo": NumberDecimal("7.50"), "moneda": "USD", "estado": "devuelto", "id_repartidor_asignado": ObjectId("020000000000000000000001"), "id_ruta": ObjectId("030000000000000000000001"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-15T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "en ruta", "fecha_cambio": new Date("2026-11-15T14:00:00Z"), "ubicacion": "San Salvador", "comentario": "Salida a reparto", "usuario": "operador_demo"}, {"estado": "devuelto", "fecha_cambio": new Date("2026-11-15T17:00:00Z"), "ubicacion": "San Salvador", "comentario": "Destinatario ausente; devolución registrada", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-15T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-15T17:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000006"), "id_cliente": ObjectId("010000000000000000000003"), "codigo_rastreo": "RE-DEMO-0006", "fecha_envio": new Date("2026-11-21T12:00:00Z"), "direccion_destino": {"departamento": "La Libertad", "municipio": "Santa Tecla", "colonia": "Las Delicias", "detalle": "Dirección ficticia B"}, "peso_kg": 1.25, "costo": NumberDecimal("8.00"), "moneda": "USD", "estado": "cancelado", "id_repartidor_asignado": ObjectId("020000000000000000000001"), "id_ruta": ObjectId("030000000000000000000001"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-21T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "cancelado", "fecha_cambio": new Date("2026-11-21T17:00:00Z"), "ubicacion": "Santa Tecla", "comentario": "Cancelación solicitada antes del despacho", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-21T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-21T17:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000007"), "id_cliente": ObjectId("010000000000000000000004"), "codigo_rastreo": "RE-DEMO-0007", "fecha_envio": new Date("2026-11-28T12:00:00Z"), "direccion_destino": {"departamento": "Santa Ana", "municipio": "Santa Ana", "colonia": "Centro", "detalle": "Dirección ficticia C"}, "peso_kg": 2.0, "costo": NumberDecimal("8.50"), "moneda": "USD", "estado": "en ruta", "id_repartidor_asignado": ObjectId("020000000000000000000002"), "id_ruta": ObjectId("030000000000000000000002"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-28T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "en ruta", "fecha_cambio": new Date("2026-11-28T14:00:00Z"), "ubicacion": "Santa Ana", "comentario": "Salida a reparto", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-28T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-28T14:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000008"), "id_cliente": ObjectId("010000000000000000000004"), "codigo_rastreo": "RE-DEMO-0008", "fecha_envio": new Date("2026-11-18T12:00:00Z"), "direccion_destino": {"departamento": "Sonsonate", "municipio": "Sonsonate", "colonia": "El Ángel", "detalle": "Dirección ficticia D"}, "peso_kg": 2.75, "costo": NumberDecimal("9.00"), "moneda": "USD", "estado": "entregado", "id_repartidor_asignado": ObjectId("020000000000000000000002"), "id_ruta": ObjectId("030000000000000000000002"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-18T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "en ruta", "fecha_cambio": new Date("2026-11-18T14:00:00Z"), "ubicacion": "Sonsonate", "comentario": "Salida a reparto", "usuario": "operador_demo"}, {"estado": "entregado", "fecha_cambio": new Date("2026-11-18T17:00:00Z"), "ubicacion": "Sonsonate", "comentario": "Entrega confirmada", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-18T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-18T17:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("040000000000000000000009"), "id_cliente": ObjectId("010000000000000000000005"), "codigo_rastreo": "RE-DEMO-0009", "fecha_envio": new Date("2026-11-05T12:00:00Z"), "direccion_destino": {"departamento": "San Miguel", "municipio": "San Miguel", "colonia": "Ciudad Jardín", "detalle": "Dirección ficticia E"}, "peso_kg": 3.5, "costo": NumberDecimal("9.50"), "moneda": "USD", "estado": "entregado", "id_repartidor_asignado": ObjectId("020000000000000000000003"), "id_ruta": ObjectId("030000000000000000000003"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-05T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "en ruta", "fecha_cambio": new Date("2026-11-05T14:00:00Z"), "ubicacion": "San Miguel", "comentario": "Salida a reparto", "usuario": "operador_demo"}, {"estado": "entregado", "fecha_cambio": new Date("2026-11-05T17:00:00Z"), "ubicacion": "San Miguel", "comentario": "Entrega confirmada", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-05T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-05T17:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("04000000000000000000000a"), "id_cliente": ObjectId("010000000000000000000001"), "codigo_rastreo": "RE-DEMO-0010", "fecha_envio": new Date("2026-12-02T12:00:00Z"), "direccion_destino": {"departamento": "La Libertad", "municipio": "Santa Tecla", "colonia": "Las Delicias", "detalle": "Dirección ficticia B"}, "peso_kg": 0.5, "costo": NumberDecimal("10.00"), "moneda": "USD", "estado": "pendiente", "id_repartidor_asignado": ObjectId("020000000000000000000001"), "id_ruta": ObjectId("030000000000000000000001"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-12-02T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-12-02T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-12-02T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("04000000000000000000000b"), "id_cliente": ObjectId("010000000000000000000002"), "codigo_rastreo": "RE-DEMO-0011", "fecha_envio": new Date("2026-11-16T12:00:00Z"), "direccion_destino": {"departamento": "Sonsonate", "municipio": "Sonsonate", "colonia": "El Ángel", "detalle": "Dirección ficticia D"}, "peso_kg": 1.25, "costo": NumberDecimal("10.50"), "moneda": "USD", "estado": "pendiente", "id_repartidor_asignado": ObjectId("020000000000000000000002"), "id_ruta": ObjectId("030000000000000000000002"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-16T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-16T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-16T12:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("04000000000000000000000c"), "id_cliente": ObjectId("010000000000000000000003"), "codigo_rastreo": "RE-DEMO-0012", "fecha_envio": new Date("2026-11-24T12:00:00Z"), "direccion_destino": {"departamento": "San Salvador", "municipio": "San Salvador", "colonia": "Centro", "detalle": "Dirección ficticia A"}, "peso_kg": 2.0, "costo": NumberDecimal("11.00"), "moneda": "USD", "estado": "entregado", "id_repartidor_asignado": ObjectId("020000000000000000000001"), "id_ruta": ObjectId("030000000000000000000001"), "historial_estados": [{"estado": "pendiente", "fecha_cambio": new Date("2026-11-24T12:00:00Z"), "ubicacion": "Centro de distribución", "comentario": "Envío registrado", "usuario": "operador_demo"}, {"estado": "en ruta", "fecha_cambio": new Date("2026-11-24T14:00:00Z"), "ubicacion": "San Salvador", "comentario": "Salida a reparto", "usuario": "operador_demo"}, {"estado": "entregado", "fecha_cambio": new Date("2026-11-24T17:00:00Z"), "ubicacion": "San Salvador", "comentario": "Entrega confirmada", "usuario": "operador_demo"}], "meta": {"creado_en": new Date("2026-11-24T12:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-24T17:00:00Z"), "actualizado_por": "operador_demo"}}
]) {
  db.envios.updateOne({_id: documento._id}, {$setOnInsert: documento}, {upsert: true});
}

// Datos de pagos
for (const documento of [
  {"_id": ObjectId("050000000000000000000001"), "id_envio": ObjectId("040000000000000000000001"), "monto": NumberDecimal("5.50"), "moneda": "USD", "metodo": "tarjeta", "fecha": new Date("2026-11-20T13:00:00Z"), "estado": "pendiente", "meta": {"creado_en": new Date("2026-11-20T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-20T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000002"), "id_envio": ObjectId("040000000000000000000002"), "monto": NumberDecimal("6.00"), "moneda": "USD", "metodo": "efectivo", "fecha": new Date("2026-11-26T13:00:00Z"), "estado": "pendiente", "meta": {"creado_en": new Date("2026-11-26T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-26T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000003"), "id_envio": ObjectId("040000000000000000000003"), "monto": NumberDecimal("6.50"), "moneda": "USD", "metodo": "contra entrega", "fecha": new Date("2026-11-10T13:00:00Z"), "estado": "aprobado", "meta": {"creado_en": new Date("2026-11-10T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-10T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000004"), "id_envio": ObjectId("040000000000000000000004"), "monto": NumberDecimal("7.00"), "moneda": "USD", "metodo": "tarjeta", "fecha": new Date("2026-12-01T13:00:00Z"), "estado": "pendiente", "meta": {"creado_en": new Date("2026-12-01T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-12-01T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000005"), "id_envio": ObjectId("040000000000000000000005"), "monto": NumberDecimal("7.50"), "moneda": "USD", "metodo": "efectivo", "fecha": new Date("2026-11-15T13:00:00Z"), "estado": "fallido", "meta": {"creado_en": new Date("2026-11-15T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-15T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000006"), "id_envio": ObjectId("040000000000000000000006"), "monto": NumberDecimal("8.00"), "moneda": "USD", "metodo": "contra entrega", "fecha": new Date("2026-11-21T13:00:00Z"), "estado": "pendiente", "meta": {"creado_en": new Date("2026-11-21T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-21T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000007"), "id_envio": ObjectId("040000000000000000000007"), "monto": NumberDecimal("8.50"), "moneda": "USD", "metodo": "tarjeta", "fecha": new Date("2026-11-28T13:00:00Z"), "estado": "pendiente", "meta": {"creado_en": new Date("2026-11-28T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-28T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000008"), "id_envio": ObjectId("040000000000000000000008"), "monto": NumberDecimal("9.00"), "moneda": "USD", "metodo": "efectivo", "fecha": new Date("2026-11-18T13:00:00Z"), "estado": "aprobado", "meta": {"creado_en": new Date("2026-11-18T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-18T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("050000000000000000000009"), "id_envio": ObjectId("040000000000000000000009"), "monto": NumberDecimal("9.50"), "moneda": "USD", "metodo": "contra entrega", "fecha": new Date("2026-11-05T13:00:00Z"), "estado": "aprobado", "meta": {"creado_en": new Date("2026-11-05T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-05T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("05000000000000000000000a"), "id_envio": ObjectId("04000000000000000000000a"), "monto": NumberDecimal("10.00"), "moneda": "USD", "metodo": "tarjeta", "fecha": new Date("2026-12-02T13:00:00Z"), "estado": "pendiente", "meta": {"creado_en": new Date("2026-12-02T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-12-02T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("05000000000000000000000b"), "id_envio": ObjectId("04000000000000000000000b"), "monto": NumberDecimal("10.50"), "moneda": "USD", "metodo": "efectivo", "fecha": new Date("2026-11-16T13:00:00Z"), "estado": "pendiente", "meta": {"creado_en": new Date("2026-11-16T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-16T13:00:00Z"), "actualizado_por": "operador_demo"}},
  {"_id": ObjectId("05000000000000000000000c"), "id_envio": ObjectId("04000000000000000000000c"), "monto": NumberDecimal("11.00"), "moneda": "USD", "metodo": "contra entrega", "fecha": new Date("2026-11-24T13:00:00Z"), "estado": "aprobado", "meta": {"creado_en": new Date("2026-11-24T13:00:00Z"), "creado_por": "operador_demo", "actualizado_en": new Date("2026-11-24T13:00:00Z"), "actualizado_por": "operador_demo"}}
]) {
  db.pagos.updateOne({_id: documento._id}, {$setOnInsert: documento}, {upsert: true});
}

// Datos de auditoria
for (const documento of [
  {"_id": ObjectId("060000000000000000000001"), "coleccion": "clientes", "id_documento": ObjectId("010000000000000000000001"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000002"), "coleccion": "clientes", "id_documento": ObjectId("010000000000000000000002"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000003"), "coleccion": "clientes", "id_documento": ObjectId("010000000000000000000003"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000004"), "coleccion": "clientes", "id_documento": ObjectId("010000000000000000000004"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000005"), "coleccion": "clientes", "id_documento": ObjectId("010000000000000000000005"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000006"), "coleccion": "clientes", "id_documento": ObjectId("010000000000000000000006"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000007"), "coleccion": "repartidores", "id_documento": ObjectId("020000000000000000000001"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000008"), "coleccion": "repartidores", "id_documento": ObjectId("020000000000000000000002"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000009"), "coleccion": "repartidores", "id_documento": ObjectId("020000000000000000000003"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000000a"), "coleccion": "rutas", "id_documento": ObjectId("030000000000000000000001"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000000b"), "coleccion": "rutas", "id_documento": ObjectId("030000000000000000000002"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000000c"), "coleccion": "rutas", "id_documento": ObjectId("030000000000000000000003"), "accion": "crear", "fecha": new Date("2026-11-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000000d"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000001"), "accion": "crear", "fecha": new Date("2026-11-20T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000000e"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000002"), "accion": "crear", "fecha": new Date("2026-11-26T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000000f"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000002"), "accion": "cambiar_estado", "fecha": new Date("2026-11-26T14:00:00Z"), "usuario": "operador_demo", "detalle": "Salida a reparto: en ruta"},
  {"_id": ObjectId("060000000000000000000010"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000003"), "accion": "crear", "fecha": new Date("2026-11-10T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000011"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000003"), "accion": "cambiar_estado", "fecha": new Date("2026-11-10T14:00:00Z"), "usuario": "operador_demo", "detalle": "Salida a reparto: en ruta"},
  {"_id": ObjectId("060000000000000000000012"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000003"), "accion": "cambiar_estado", "fecha": new Date("2026-11-10T17:00:00Z"), "usuario": "operador_demo", "detalle": "Entrega confirmada: entregado"},
  {"_id": ObjectId("060000000000000000000013"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000004"), "accion": "crear", "fecha": new Date("2026-12-01T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000014"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000005"), "accion": "crear", "fecha": new Date("2026-11-15T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000015"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000005"), "accion": "cambiar_estado", "fecha": new Date("2026-11-15T14:00:00Z"), "usuario": "operador_demo", "detalle": "Salida a reparto: en ruta"},
  {"_id": ObjectId("060000000000000000000016"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000005"), "accion": "cambiar_estado", "fecha": new Date("2026-11-15T17:00:00Z"), "usuario": "operador_demo", "detalle": "Destinatario ausente; devolución registrada: devuelto"},
  {"_id": ObjectId("060000000000000000000017"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000006"), "accion": "crear", "fecha": new Date("2026-11-21T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000018"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000006"), "accion": "cambiar_estado", "fecha": new Date("2026-11-21T17:00:00Z"), "usuario": "operador_demo", "detalle": "Cancelación solicitada antes del despacho: cancelado"},
  {"_id": ObjectId("060000000000000000000019"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000007"), "accion": "crear", "fecha": new Date("2026-11-28T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000001a"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000007"), "accion": "cambiar_estado", "fecha": new Date("2026-11-28T14:00:00Z"), "usuario": "operador_demo", "detalle": "Salida a reparto: en ruta"},
  {"_id": ObjectId("06000000000000000000001b"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000008"), "accion": "crear", "fecha": new Date("2026-11-18T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000001c"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000008"), "accion": "cambiar_estado", "fecha": new Date("2026-11-18T14:00:00Z"), "usuario": "operador_demo", "detalle": "Salida a reparto: en ruta"},
  {"_id": ObjectId("06000000000000000000001d"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000008"), "accion": "cambiar_estado", "fecha": new Date("2026-11-18T17:00:00Z"), "usuario": "operador_demo", "detalle": "Entrega confirmada: entregado"},
  {"_id": ObjectId("06000000000000000000001e"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000009"), "accion": "crear", "fecha": new Date("2026-11-05T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000001f"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000009"), "accion": "cambiar_estado", "fecha": new Date("2026-11-05T14:00:00Z"), "usuario": "operador_demo", "detalle": "Salida a reparto: en ruta"},
  {"_id": ObjectId("060000000000000000000020"), "coleccion": "envios", "id_documento": ObjectId("040000000000000000000009"), "accion": "cambiar_estado", "fecha": new Date("2026-11-05T17:00:00Z"), "usuario": "operador_demo", "detalle": "Entrega confirmada: entregado"},
  {"_id": ObjectId("060000000000000000000021"), "coleccion": "envios", "id_documento": ObjectId("04000000000000000000000a"), "accion": "crear", "fecha": new Date("2026-12-02T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000022"), "coleccion": "envios", "id_documento": ObjectId("04000000000000000000000b"), "accion": "crear", "fecha": new Date("2026-11-16T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000023"), "coleccion": "envios", "id_documento": ObjectId("04000000000000000000000c"), "accion": "crear", "fecha": new Date("2026-11-24T12:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000024"), "coleccion": "envios", "id_documento": ObjectId("04000000000000000000000c"), "accion": "cambiar_estado", "fecha": new Date("2026-11-24T14:00:00Z"), "usuario": "operador_demo", "detalle": "Salida a reparto: en ruta"},
  {"_id": ObjectId("060000000000000000000025"), "coleccion": "envios", "id_documento": ObjectId("04000000000000000000000c"), "accion": "cambiar_estado", "fecha": new Date("2026-11-24T17:00:00Z"), "usuario": "operador_demo", "detalle": "Entrega confirmada: entregado"},
  {"_id": ObjectId("060000000000000000000026"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000001"), "accion": "crear", "fecha": new Date("2026-11-20T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000027"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000002"), "accion": "crear", "fecha": new Date("2026-11-26T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000028"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000003"), "accion": "crear", "fecha": new Date("2026-11-10T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000029"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000004"), "accion": "crear", "fecha": new Date("2026-12-01T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000002a"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000005"), "accion": "crear", "fecha": new Date("2026-11-15T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000002b"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000006"), "accion": "crear", "fecha": new Date("2026-11-21T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000002c"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000007"), "accion": "crear", "fecha": new Date("2026-11-28T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000002d"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000008"), "accion": "crear", "fecha": new Date("2026-11-18T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000002e"), "coleccion": "pagos", "id_documento": ObjectId("050000000000000000000009"), "accion": "crear", "fecha": new Date("2026-11-05T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("06000000000000000000002f"), "coleccion": "pagos", "id_documento": ObjectId("05000000000000000000000a"), "accion": "crear", "fecha": new Date("2026-12-02T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000030"), "coleccion": "pagos", "id_documento": ObjectId("05000000000000000000000b"), "accion": "crear", "fecha": new Date("2026-11-16T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"},
  {"_id": ObjectId("060000000000000000000031"), "coleccion": "pagos", "id_documento": ObjectId("05000000000000000000000c"), "accion": "crear", "fecha": new Date("2026-11-24T13:00:00Z"), "usuario": "operador_demo", "detalle": "Alta de registro ficticio de prueba"}
]) {
  db.auditoria.updateOne({_id: documento._id}, {$setOnInsert: documento}, {upsert: true});
}

({base: db.getName(), colecciones: db.getCollectionNames(), envios: db.envios.countDocuments({})});

