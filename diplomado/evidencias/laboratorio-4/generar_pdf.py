from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    Image, PageBreak, KeepTogether
)

ROOT = Path(__file__).resolve().parents[3]
EVIDENCIA = ROOT / "diplomado/evidencias/laboratorio-4"
SALIDA = ROOT / "outputs/Laboratorio_4_ReservaFESC_Evidencias.pdf"
SALIDA.parent.mkdir(parents=True, exist_ok=True)

ROJO = colors.HexColor("#9F1239")
ROJO_OSCURO = colors.HexColor("#881337")
TEXTO = colors.HexColor("#1E293B")
SUAVE = colors.HexColor("#475569")
BORDE = colors.HexColor("#CBD5E1")
FONDO = colors.HexColor("#F8FAFC")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="Portada", parent=styles["Title"], fontName="Helvetica-Bold", fontSize=28, leading=33, textColor=ROJO_OSCURO, alignment=TA_CENTER, spaceAfter=16))
styles.add(ParagraphStyle(name="Subtitulo", parent=styles["Normal"], fontName="Helvetica", fontSize=13, leading=19, textColor=SUAVE, alignment=TA_CENTER, spaceAfter=10))
styles.add(ParagraphStyle(name="H1R", parent=styles["Heading1"], fontName="Helvetica-Bold", fontSize=20, leading=24, textColor=ROJO_OSCURO, spaceBefore=6, spaceAfter=12))
styles.add(ParagraphStyle(name="H2R", parent=styles["Heading2"], fontName="Helvetica-Bold", fontSize=14, leading=18, textColor=TEXTO, spaceBefore=10, spaceAfter=7))
styles.add(ParagraphStyle(name="CuerpoR", parent=styles["BodyText"], fontName="Helvetica", fontSize=9.6, leading=14, textColor=TEXTO, spaceAfter=7))
styles.add(ParagraphStyle(name="Pequeno", parent=styles["BodyText"], fontName="Helvetica", fontSize=8.2, leading=11, textColor=SUAVE))
styles.add(ParagraphStyle(name="Etiqueta", parent=styles["BodyText"], fontName="Helvetica-Bold", fontSize=9, leading=12, textColor=ROJO_OSCURO))
styles.add(ParagraphStyle(name="TablaHeader", parent=styles["BodyText"], fontName="Helvetica-Bold", fontSize=9, leading=12, textColor=colors.white))

def p(text, style="CuerpoR"):
    return Paragraph(text, styles[style])

def imagen(nombre, ancho=16.5*cm):
    ruta = EVIDENCIA / "capturas" / nombre
    img = Image(str(ruta))
    ratio = min(ancho / img.imageWidth, 19.5*cm / img.imageHeight)
    img.drawWidth = img.imageWidth * ratio
    img.drawHeight = img.imageHeight * ratio
    return img

def encabezado_pie(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(BORDE)
    canvas.line(1.7*cm, 1.35*cm, 19.3*cm, 1.35*cm)
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(SUAVE)
    canvas.drawString(1.7*cm, 0.9*cm, "ReservaFESC - Laboratorio 4")
    canvas.drawRightString(19.3*cm, 0.9*cm, f"Página {doc.page}")
    canvas.restoreState()

doc = SimpleDocTemplate(
    str(SALIDA), pagesize=A4,
    rightMargin=1.7*cm, leftMargin=1.7*cm,
    topMargin=1.6*cm, bottomMargin=1.7*cm,
    title="Laboratorio 4 - ReservaFESC - Evidencias",
    author="Equipo Juan Parada"
)

story = [
    Spacer(1, 3.2*cm),
    p("DIPLOMADO EN DESARROLLO WEB FULL STACK", "Etiqueta"),
    Spacer(1, 0.4*cm),
    p("Laboratorio 4<br/>JavaScript y DOM", "Portada"),
    p("ReservaFESC - Evidencias de implementación y pruebas", "Subtitulo"),
    Spacer(1, 0.6*cm),
    Table([
        [p("Base verificable", "Etiqueta"), p("PR #20, cabeza b27a02a")],
        [p("Rama de integración", "Etiqueta"), p("feature/laboratorio-4")],
        [p("Fecha de verificación", "Etiqueta"), p("18 de diciembre de 2026")],
        [p("Estado", "Etiqueta"), p("Implementado y probado; revisión externa pendiente")],
    ], colWidths=[4.4*cm, 11.5*cm], style=TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), colors.white),
        ("GRID", (0,0), (-1,-1), 0.6, BORDE),
        ("VALIGN", (0,0), (-1,-1), "TOP"),
        ("LEFTPADDING", (0,0), (-1,-1), 9),
        ("RIGHTPADDING", (0,0), (-1,-1), 9),
        ("TOPPADDING", (0,0), (-1,-1), 8),
        ("BOTTOMPADDING", (0,0), (-1,-1), 8),
    ])),
    Spacer(1, 1*cm),
    p("Este informe documenta resultados reales. No acredita aprobaciones, fusiones ni enlaces de Figma que no existan.", "Subtitulo"),
    PageBreak(),
    p("1. Alcance y trazabilidad", "H1R"),
    p("La implementación parte exactamente de la cabeza <b>b27a02a</b> del PR #20. La rama <b>main</b> no se modificó. Los cambios de datos/listado, filtros y validación se publicaron en ramas separadas y se consolidaron en <b>feature/laboratorio-4</b>."),
    p("Ramas y pull requests", "H2R"),
    Table([
        [p("Componente", "TablaHeader"), p("Rama / PR", "TablaHeader"), p("Resultado", "TablaHeader")],
        [p("Base y listado"), p("feature/js-listado - PR #21"), p("Datos compartidos y cinco tarjetas dinámicas")],
        [p("Filtros"), p("feature/js-filtro - PR #22"), p("Nombre, capacidad mínima y sin resultados")],
        [p("Validación"), p("feature/js-validacion - PR #23"), p("Ocupación, capacidad y confirmación")],
        [p("Integración"), p("feature/laboratorio-4 - PR #25"), p("Suite, evidencias, fuentes y PDF")],
    ], colWidths=[4.1*cm, 5.4*cm, 7.1*cm], repeatRows=1, style=TableStyle([
        ("BACKGROUND", (0,0), (-1,0), ROJO),
        ("TEXTCOLOR", (0,0), (-1,0), colors.white),
        ("GRID", (0,0), (-1,-1), 0.5, BORDE),
        ("VALIGN", (0,0), (-1,-1), "TOP"),
        ("ROWBACKGROUNDS", (0,1), (-1,-1), [colors.white, FONDO]),
        ("LEFTPADDING", (0,0), (-1,-1), 7),
        ("RIGHTPADDING", (0,0), (-1,-1), 7),
        ("TOPPADDING", (0,0), (-1,-1), 7),
        ("BOTTOMPADDING", (0,0), (-1,-1), 7),
    ])),
    p("Criterios implementados", "H2R"),
    p("• Arreglo de aulas en <b>js/datos.js</b>.<br/>• Tarjetas creadas con <b>createElement</b> y <b>textContent</b>.<br/>• Scripts con <b>defer</b> en el orden requerido.<br/>• Regiones de mensaje con <b>role=\"status\"</b>.<br/>• Formulario con personas, <b>preventDefault</b>, <b>find</b> y <b>Number</b>."),
    PageBreak(),
    p("2. Listado y filtros", "H1R"),
    p("La página genera cinco tarjetas desde los datos compartidos. El filtro por nombre reacciona durante la escritura y se combina con la capacidad mínima."),
    imagen("listado-1280.png", 16.8*cm),
    Spacer(1, 0.25*cm),
    p("Vista de escritorio: cinco aulas, estado de disponibilidad y controles combinables.", "Pequeno"),
    PageBreak(),
    p("3. Estado sin resultados y responsive", "H1R"),
    p("Con nombre <b>1</b> y capacidad mínima <b>31</b>, ninguna aula cumple ambas condiciones. La región accesible anuncia “Sin resultados”."),
    imagen("sin-resultados-390.png", 8.2*cm),
    Spacer(1, 0.25*cm),
    p("Viewport móvil real de 390 × 844 px: documento de 390 px, sin desplazamiento horizontal.", "Pequeno"),
    PageBreak(),
    p("4. Validación del formulario", "H1R"),
    p("El formulario no recarga la página. Busca el aula seleccionada, convierte la cantidad de personas y muestra el resultado con texto seguro."),
    imagen("reserva-enviada-1280.png", 16.2*cm),
    Spacer(1, 0.2*cm),
    Table([
        [p("Entrada", "TablaHeader"), p("Resultado", "TablaHeader")],
        [p("A103, 20 personas"), p("Reserva enviada")],
        [p("A103, 40 personas"), p("Sin cupo")],
        [p("B201, 5 personas"), p("Aula ocupada")],
    ], colWidths=[8.1*cm, 8.1*cm], style=TableStyle([
        ("BACKGROUND", (0,0), (-1,0), ROJO),
        ("TEXTCOLOR", (0,0), (-1,0), colors.white),
        ("GRID", (0,0), (-1,-1), 0.5, BORDE),
        ("ROWBACKGROUNDS", (0,1), (-1,-1), [colors.white, FONDO]),
        ("LEFTPADDING", (0,0), (-1,-1), 7),
        ("TOPPADDING", (0,0), (-1,-1), 6),
        ("BOTTOMPADDING", (0,0), (-1,-1), 6),
    ])),
    PageBreak(),
    p("5. Resultados de pruebas", "H1R"),
    p("La suite se ejecutó en Chromium mediante Playwright contra un servidor HTTP local. Después de corregir el viewport del arnés, todos los escenarios se repitieron desde cero."),
    Table([
        [p("Métrica", "TablaHeader"), p("Resultado", "TablaHeader")],
        [p("Escenarios"), p("7")],
        [p("Correctos"), p("7")],
        [p("Errores de consola"), p("0")],
        [p("Excepciones de página"), p("0")],
        [p("Desbordamientos horizontales"), p("0 a 390 y 1280 px")],
    ], colWidths=[8.1*cm, 8.1*cm], style=TableStyle([
        ("BACKGROUND", (0,0), (-1,0), ROJO),
        ("TEXTCOLOR", (0,0), (-1,0), colors.white),
        ("GRID", (0,0), (-1,-1), 0.5, BORDE),
        ("ROWBACKGROUNDS", (0,1), (-1,-1), [colors.white, FONDO]),
        ("LEFTPADDING", (0,0), (-1,-1), 8),
        ("TOPPADDING", (0,0), (-1,-1), 7),
        ("BOTTOMPADDING", (0,0), (-1,-1), 7),
    ])),
    p("Casos cubiertos", "H2R"),
    p("Listado inicial; búsqueda b2; combinación sin resultados; reserva válida; reserva sin cupo; aula ocupada; preselección C305 mediante parámetro de URL."),
    p("Fuentes reproducibles", "H2R"),
    p("El paquete incluye el arnés <b>pruebas-funcionales.mjs</b>, el registro estructurado <b>resultados-pruebas.json</b>, las capturas originales, <b>docs/pruebas-dia4.md</b> y un ZIP con los archivos fuente."),
    p("Pendientes externos", "H2R"),
    p("Los PR requieren revisión ajena. Hasta que ocurra, el Project permanece en “under review”. No se atribuye aprobación o fusión a ninguna persona y no se avanza al Laboratorio 5."),
]

doc.build(story, onFirstPage=encabezado_pie, onLaterPages=encabezado_pie)
print(SALIDA)
