import json
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, PageBreak

ROOT = Path(__file__).resolve().parents[3]
EVIDENCIA = ROOT / "diplomado/evidencias/laboratorio-5"
SALIDA = ROOT / "outputs/Laboratorio_5_ReservaFESC_Evidencias.pdf"
SALIDA.parent.mkdir(parents=True, exist_ok=True)
RESULTADOS = json.loads((EVIDENCIA / "resultados-pruebas.json").read_text())
AUDITORIA = json.loads((EVIDENCIA / "auditoria.json").read_text())

ROJO = colors.HexColor("#A30D2D")
ROJO_OSCURO = colors.HexColor("#7F1028")
TEXTO = colors.HexColor("#1F2937")
SUAVE = colors.HexColor("#526072")
BORDE = colors.HexColor("#CBD5E1")
FONDO = colors.HexColor("#F8FAFC")
VERDE = colors.HexColor("#166534")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="Portada5", parent=styles["Title"], fontName="Helvetica-Bold", fontSize=27, leading=32, textColor=ROJO_OSCURO, alignment=TA_CENTER, spaceAfter=16))
styles.add(ParagraphStyle(name="Subtitulo5", parent=styles["Normal"], fontName="Helvetica", fontSize=12.5, leading=18, textColor=SUAVE, alignment=TA_CENTER, spaceAfter=10))
styles.add(ParagraphStyle(name="H1R5", parent=styles["Heading1"], fontName="Helvetica-Bold", fontSize=19, leading=23, textColor=ROJO_OSCURO, spaceBefore=5, spaceAfter=11))
styles.add(ParagraphStyle(name="H2R5", parent=styles["Heading2"], fontName="Helvetica-Bold", fontSize=13.5, leading=17, textColor=TEXTO, spaceBefore=9, spaceAfter=6))
styles.add(ParagraphStyle(name="CuerpoR5", parent=styles["BodyText"], fontName="Helvetica", fontSize=9.5, leading=13.8, textColor=TEXTO, spaceAfter=7))
styles.add(ParagraphStyle(name="Pequeno5", parent=styles["BodyText"], fontName="Helvetica", fontSize=8.1, leading=11, textColor=SUAVE))
styles.add(ParagraphStyle(name="Etiqueta5", parent=styles["BodyText"], fontName="Helvetica-Bold", fontSize=9, leading=12, textColor=ROJO_OSCURO))
styles.add(ParagraphStyle(name="TablaHeader5", parent=styles["BodyText"], fontName="Helvetica-Bold", fontSize=8.8, leading=11.5, textColor=colors.white))
styles.add(ParagraphStyle(name="OK5", parent=styles["BodyText"], fontName="Helvetica-Bold", fontSize=9.5, leading=13, textColor=VERDE))

def p(text, style="CuerpoR5"):
    return Paragraph(text, styles[style])

def imagen(nombre, ancho=16.5*cm, alto_max=19.5*cm):
    ruta = EVIDENCIA / "capturas" / nombre
    img = Image(str(ruta))
    ratio = min(ancho / img.imageWidth, alto_max / img.imageHeight)
    img.drawWidth = img.imageWidth * ratio
    img.drawHeight = img.imageHeight * ratio
    return img

def tabla(filas, anchos):
    return Table(filas, colWidths=anchos, repeatRows=1, style=TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), ROJO),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, BORDE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, FONDO]),
        ("LEFTPADDING", (0, 0), (-1, -1), 7),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
    ]))

def encabezado_pie(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(BORDE)
    canvas.line(1.7*cm, 1.35*cm, 19.3*cm, 1.35*cm)
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(SUAVE)
    canvas.drawString(1.7*cm, 0.9*cm, "ReservaFESC - Laboratorio 5")
    canvas.drawRightString(19.3*cm, 0.9*cm, f"Pagina {doc.page}")
    canvas.restoreState()

doc = SimpleDocTemplate(
    str(SALIDA), pagesize=A4,
    rightMargin=1.7*cm, leftMargin=1.7*cm,
    topMargin=1.6*cm, bottomMargin=1.7*cm,
    title="Laboratorio 5 - ReservaFESC - Evidencias",
    author="Equipo Juan Parada"
)

story = [
    Spacer(1, 3.0*cm),
    p("DIPLOMADO EN DESARROLLO WEB FULL STACK", "Etiqueta5"),
    Spacer(1, 0.4*cm),
    p("Laboratorio 5<br/>React, publicacion y cierre del Sprint 1", "Portada5"),
    p("ReservaFESC - Evidencias de implementacion y pruebas", "Subtitulo5"),
    Spacer(1, 0.55*cm),
    Table([
        [p("Base verificable", "Etiqueta5"), p("feature/laboratorio-4 en 27f2848d9b1f94b482bfe874ff243f7d061a1e2a")],
        [p("Implementacion", "Etiqueta5"), p("feature/laboratorio-5 en b48ceefb3c92c97a078ec9b25a8a74112278702e")],
        [p("Pull request", "Etiqueta5"), p("PR #26 contra feature/laboratorio-4")],
        [p("Fecha", "Etiqueta5"), p("18 de diciembre de 2026")],
        [p("Estado", "Etiqueta5"), p("Implementado y probado; revision externa pendiente")],
    ], colWidths=[4.2*cm, 11.7*cm], style=TableStyle([
        ("GRID", (0, 0), (-1, -1), 0.6, BORDE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 8),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
    ])),
    Spacer(1, 0.9*cm),
    p("Informe verificable: no acredita publicacion, aprobacion ni fusion que todavia no existan.", "Subtitulo5"),
    PageBreak(),
    p("1. Alcance y trazabilidad", "H1R5"),
    p("La rama se creo directamente desde la cabeza exacta del Laboratorio 4. <b>main no fue modificada</b>. El PR #25 permanece abierto y el PR #26 se encadeno contra feature/laboratorio-4 para conservar la dependencia sin adelantar cambios."),
    p("Entregables", "H2R5"),
    tabla([
        [p("Elemento", "TablaHeader5"), p("Implementacion", "TablaHeader5"), p("Estado", "TablaHeader5")],
        [p("Proyecto individual"), p("react/david con Vite y React"), p("Completo", "OK5")],
        [p("Componente"), p("TarjetaAula recibe el objeto por props"), p("Completo", "OK5")],
        [p("Listado"), p("datos.js, map y key por nombre"), p("Completo", "OK5")],
        [p("Buscador"), p("useState, controlado y sin distinguir mayusculas"), p("Completo", "OK5")],
        [p("Documentacion"), p("Pruebas, demo, retrospectiva y publicacion"), p("Completo", "OK5")],
    ], [4.0*cm, 8.7*cm, 3.5*cm]),
    p("Control de versiones", "H2R5"),
    p("PR #26 esta abierto, es fusionable, fue agregado al Project #1 con estado <b>under review</b> y solicita revision a <b>JMP-C4</b>. El autor no aprobo ni fusiono su propio trabajo."),
    p("Entorno", "H2R5"),
    p("Se verificaron Node v24.16.0 en la sesion interactiva y Node v22.20.0 en los scripts de npm. Ambos satisfacen el requisito del laboratorio. npm no reporto vulnerabilidades."),
    PageBreak(),
    p("2. Componente, props y lista", "H1R5"),
    p("Las cinco tarjetas se producen desde el arreglo de aulas. Cada tarjeta recibe el objeto aula mediante props y App usa map con una key estable basada en el nombre."),
    imagen("react-1280-inicial.png", 16.8*cm, 16.8*cm),
    Spacer(1, 0.2*cm),
    p("Vista de escritorio a 1280 px: cinco aulas, contador y tarjetas adaptables.", "Pequeno5"),
    PageBreak(),
    p("3. Busqueda controlada", "H1R5"),
    p("El input de busqueda conserva su valor en useState. El filtrado compara texto en minusculas y el estado accesible cambia con el resultado."),
    imagen("react-1280-b2.png", 16.0*cm, 8.5*cm),
    Spacer(1, 0.2*cm),
    p("Entrada b2: una coincidencia, Aula B201.", "Pequeno5"),
    Spacer(1, 0.5*cm),
    imagen("react-1280-uno.png", 16.0*cm, 8.5*cm),
    Spacer(1, 0.2*cm),
    p("Entrada 1: A103, B201 y D110, exactamente tres coincidencias.", "Pequeno5"),
    PageBreak(),
    p("4. Responsive y estado vacio", "H1R5"),
    Table([
        [imagen("react-390-inicial.png", 7.7*cm, 18.5*cm), imagen("react-390-sin-resultados.png", 7.7*cm, 18.5*cm)]
    ], colWidths=[8.1*cm, 8.1*cm], style=TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 2),
        ("RIGHTPADDING", (0, 0), (-1, -1), 2),
    ])),
    Spacer(1, 0.2*cm),
    p("Viewport real de 390 x 844 px. La grilla usa una sola columna de 358 px, el documento mide 390 px y zzz anuncia 'No hay aulas que coincidan'.", "Pequeno5"),
    PageBreak(),
    p("5. Verificacion y publicacion", "H1R5"),
    p("La verificacion se ejecuto sobre el codigo guardado y se repitio despues de corregir dos fallos de configuracion y una opcion incorrecta del viewport del arnes."),
    tabla([
        [p("Comprobacion", "TablaHeader5"), p("Resultado", "TablaHeader5")],
        [p("ESLint"), p("Aprobado, cero errores")],
        [p("Pruebas unitarias"), p("3 de 3")],
        [p("Build de Vite"), p("Aprobado")],
        [p("Escenarios React en Chromium"), p(f"{RESULTADOS['resumen']['escenarios']} de {RESULTADOS['resumen']['escenarios']}")],
        [p("Errores de consola o pagina"), p("0")],
        [p("Desbordamientos a 390 y 1280 px"), p("0")],
        [p("Regresion del sitio Dia 4"), p("7 de 7 escenarios")],
    ], [9.0*cm, 7.2*cm]),
    p("Estrategia de GitHub Pages", "H2R5"),
    p("La configuracion esta documentada para desplegar desde la rama integrada y la raiz. No se cambiaron Settings ni se publico desde una rama pendiente. Primero un tercero debe revisar y fusionar PR #25; despues debe revisar y fusionar PR #26. Solo entonces un administrador puede habilitar Pages y registrar una URL comprobada en README."),
    p("Bloqueo exacto", "H2R5"),
    p("PR #25 y PR #26 requieren revision y fusion externas. La ausencia de URL publica es deliberada y evita presentar como realizada una publicacion que GitHub todavia no sirve."),
    p("Fuentes reproducibles", "H2R5"),
    p("La carpeta de evidencias conserva capturas originales, resultados-pruebas.json, auditoria.json, este generador y las instrucciones de reproduccion. El codigo incluye package-lock.json para fijar las dependencias instaladas."),
]

doc.build(story, onFirstPage=encabezado_pie, onLaterPages=encabezado_pie)
print(SALIDA)
