#!/usr/bin/env python3
"""Aviso automático de la mini app: «Hace 3 meses que no te vemos».

Cada día manda el aviso a quien lleva 90, 180, 270… días sin apuntar una sesión
(etiqueta «ultima_sesion» = AAAA-MM-DD en OneSignal, la pone la app).
Si la persona apunta una sesión nueva, la fecha cambia y la cuenta empieza de cero.

Necesita el secreto ONESIGNAL_API_KEY (clave de la app en OneSignal).
Textos cerrados con Marcos el 25-dic-2026: no cambiarlos sin su OK.
"""
import datetime
import json
import os
import sys
import urllib.error
import urllib.request

APP_ID = '017aba8a-01d3-4d12-8c52-78f33e2e1392'
TITULO = '👋 ¡Hola! Hace 3 meses que no te vemos por la clínica'
TEXTO = 'Esperamos que sea porque estás genial y no nos necesitas. Si no es así, ya sabes dónde estamos.'
URL = 'https://www.hingabefisioterapia.com/app/?utm_source=app&utm_medium=aviso&utm_content=3meses&aviso=3meses'
CADA_DIAS = 90
CICLOS = 40  # 40 x 90 días ≈ 10 años


def main():
    clave = os.environ.get('ONESIGNAL_API_KEY', '').strip()
    if not clave:
        sys.exit('Falta el secreto ONESIGNAL_API_KEY')
    hoy = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1))).date()
    fechas = [(hoy - datetime.timedelta(days=CADA_DIAS * k)).isoformat() for k in range(1, CICLOS + 1)]
    filtros = []
    for i, f in enumerate(fechas):
        if i:
            filtros.append({'operator': 'OR'})
        filtros.append({'field': 'tag', 'key': 'ultima_sesion', 'relation': '=', 'value': f})
    cuerpo = {
        'app_id': APP_ID,
        'target_channel': 'push',
        'name': 'Auto 3 meses ' + hoy.isoformat(),
        'filters': filtros,
        'headings': {'en': TITULO, 'es': TITULO},
        'contents': {'en': TEXTO, 'es': TEXTO},
        'url': URL,
    }
    pet = urllib.request.Request(
        'https://api.onesignal.com/notifications?c=push',
        data=json.dumps(cuerpo).encode('utf-8'),
        headers={'Authorization': 'Key ' + clave, 'Content-Type': 'application/json; charset=utf-8'},
        method='POST')
    try:
        with urllib.request.urlopen(pet, timeout=30) as r:
            res = json.loads(r.read().decode('utf-8') or '{}')
    except urllib.error.HTTPError as e:
        sys.exit('OneSignal respondió %s: %s' % (e.code, e.read().decode('utf-8', 'replace')[:500]))
    errores = res.get('errors')
    if errores and not res.get('id'):
        # Sin nadie que cumpla hoy: no es un fallo
        print('Hoy no hay a quién avisar:', errores)
        return
    print('Aviso enviado. Id:', res.get('id'), '· fechas buscadas:', fechas[0], 'y anteriores cada', CADA_DIAS, 'días')


if __name__ == '__main__':
    main()
