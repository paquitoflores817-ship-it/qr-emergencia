/*
 * Formato compartido entre el generador (index.html) y la ficha web (ver.html).
 *
 * Los datos de la persona viajan DENTRO del enlace del QR, después del "#".
 * Esa parte del enlace nunca se envía a ningún servidor: la página web solo
 * la lee en el celular de quien escanea. Así no se guarda información
 * personal en internet y no hace falta base de datos (100% gratis).
 *
 * Formato v1:  1~campo1~campo2~...~campoN~contacto1~contacto2...
 *   - cada campo va con encodeURIComponent (espacios como "+")
 *   - cada contacto es  nombre*relación*teléfono
 *   - "~" y "*" se eliminan del texto del usuario para que no se confundan
 * ¡No cambiar el orden de CAMPOS! Los QR ya impresos dejarían de leerse.
 */
(function (global) {
  'use strict';

  var VERSION = '1';
  var CAMPOS = [
    'nombre', 'nacimiento', 'sangre', 'alergias', 'enfermedades',
    'medicamentos', 'medico', 'medicoTel', 'seguro', 'direccion',
    'notas', 'pais', 'emergencia'
  ];

  function limpiar(s) {
    return String(s == null ? '' : s).replace(/\r/g, '').replace(/[~*]/g, '-').trim();
  }

  function cod(s) {
    return encodeURIComponent(limpiar(s)).replace(/%20/g, '+');
  }

  function dec(s) {
    s = String(s || '').replace(/\+/g, ' ');
    try { return decodeURIComponent(s); } catch (e) { return s; }
  }

  function contactosValidos(p) {
    return (p.contactos || []).filter(function (c) {
      return limpiar(c.nombre) || limpiar(c.tel);
    });
  }

  function codificar(p) {
    var partes = [VERSION].concat(CAMPOS.map(function (k) { return cod(p[k]); }));
    contactosValidos(p).forEach(function (c) {
      partes.push([c.nombre, c.relacion, c.tel].map(cod).join('*'));
    });
    return partes.join('~');
  }

  function decodificar(h) {
    h = String(h || '').replace(/^#/, '')
      // por si algún lector de QR "normaliza" el enlace
      .replace(/%7E/gi, '~').replace(/%2A/gi, '*');
    var partes = h.split('~');
    if (partes[0] !== VERSION || partes.length < 2) return null;
    var p = { contactos: [] };
    CAMPOS.forEach(function (k, i) { p[k] = dec(partes[i + 1]); });
    partes.slice(CAMPOS.length + 1).forEach(function (s) {
      var c = s.split('*');
      p.contactos.push({ nombre: dec(c[0]), relacion: dec(c[1]), tel: dec(c[2]) });
    });
    return p;
  }

  /* ---------- utilidades ---------- */

  function telLimpio(t) {
    return String(t || '').replace(/[^\d+]/g, '');
  }

  // Número para wa.me: solo dígitos con código de país.
  function numeroWhatsApp(t, pais) {
    var d = telLimpio(t);
    if (d.charAt(0) === '+') return d.slice(1).replace(/\D/g, '');
    d = d.replace(/\D/g, '').replace(/^00/, '');
    var cp = String(pais || '').replace(/\D/g, '');
    if (cp && d.length <= 10) d = cp + d;
    return d;
  }

  function fechaBonita(f) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f || '');
    return m ? m[3] + '/' + m[2] + '/' + m[1] : (f || '');
  }

  function edad(f) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f || '');
    if (!m) return null;
    var hoy = new Date();
    var e = hoy.getFullYear() - (+m[1]);
    var mes = hoy.getMonth() + 1, dia = hoy.getDate();
    if (mes < +m[2] || (mes === +m[2] && dia < +m[3])) e--;
    return e >= 0 && e < 130 ? e : null;
  }

  function nombreContacto(c) {
    return limpiar(c.nombre) + (limpiar(c.relacion) ? ' (' + limpiar(c.relacion) + ')' : '');
  }

  // Texto que va dentro del QR "sin internet".
  function textoEmergencia(p) {
    var L = [];
    function linea(etq, v) { v = limpiar(v); if (v) L.push(etq + v); }
    L.push('** EMERGENCIA MÉDICA **');
    var nac = fechaBonita(limpiar(p.nacimiento));
    var e = edad(p.nacimiento);
    linea('Nombre: ', limpiar(p.nombre) + (nac ? ' (nac. ' + nac + (e != null ? ', ' + e + ' años' : '') + ')' : ''));
    linea('Tipo de sangre: ', p.sangre);
    linea('ALERGIAS: ', p.alergias);
    linea('Enfermedades: ', p.enfermedades);
    linea('Medicamentos: ', p.medicamentos);
    var cs = contactosValidos(p);
    if (cs.length) {
      L.push('LLAMAR A:');
      cs.forEach(function (c) { L.push('- ' + nombreContacto(c) + ': ' + limpiar(c.tel)); });
    }
    linea('Médico: ', [limpiar(p.medico), limpiar(p.medicoTel)].filter(Boolean).join(' '));
    linea('Seguro médico: ', p.seguro);
    linea('Domicilio: ', p.direccion);
    linea('Notas: ', p.notas);
    linea('Emergencias: ', p.emergencia);
    return L.join('\n');
  }

  global.Formato = {
    CAMPOS: CAMPOS,
    limpiar: limpiar,
    codificar: codificar,
    decodificar: decodificar,
    contactosValidos: contactosValidos,
    telLimpio: telLimpio,
    numeroWhatsApp: numeroWhatsApp,
    fechaBonita: fechaBonita,
    edad: edad,
    nombreContacto: nombreContacto,
    textoEmergencia: textoEmergencia
  };
})(this);
