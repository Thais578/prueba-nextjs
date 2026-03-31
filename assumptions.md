# Assumptions

- Supongo que la API de posts siempre devuelve datos que puedo usar en JavaScript (JSON).   
- Usé un tiempo de espera de 500ms (debounce) para no hacer demasiadas peticiones mientras el usuario escribe.  
- Agregué un aviso de “conexión lenta” si las peticiones demoran demasiado, porque los usuarios pueden tener internet inestable.