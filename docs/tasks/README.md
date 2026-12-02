# Tareas de NuvioWeb

| Prioridad | Tarea                                                                          | Estado    | Rama                                |
| --------- | ------------------------------------------------------------------------------ | --------- | ----------------------------------- |
| P0        | [NVW-002 · Reproducción completa de fuentes HTTP](NVW-002.md)                  | En curso  | `experiment/nvw-002-http-playback`  |
| P1        | [NVW-001 · Validar la configuración de Supabase en la compilación](NVW-001.md) | Pendiente | `experiment/nvw-001-supabase-build` |

Empezá por NVW-002. Si un fallo es reproducible, registralo con su caso de prueba y corregilo en una rama experimental antes de integrarlo a `main`.

## Flujo de trabajo

1. Copiá [la plantilla](TEMPLATE.md) a `NVW-NNN.md`, agregá la tarea a esta lista y anotá cómo reproducir el fallo y qué resultado se espera.
2. Creá una rama `experiment/nvw-NNN-descripcion` desde `main` actualizado y cambiá el estado a **En curso**. Si falta un dato o acceso para continuar, usá **Bloqueada** y registrá qué hace falta.
3. Probá el arreglo en esa rama. Repetí la comprobación que fallaba, corré las pruebas relevantes y anotá los resultados en **Validación**. Cuando se cumplan los criterios de aceptación, marcá la tarea como **Lista para integrar**.
4. Integrá la rama mediante un pull request a `main` cuando pasen los chequeos requeridos y se complete la revisión. Marcá la tarea como **Hecha** al integrarla y mantené el estado de la tabla al día.
