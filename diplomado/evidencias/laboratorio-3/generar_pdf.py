from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    Image,
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parents[3]
EVIDENCE = Path(__file__).resolve().parent
OUTPUT = ROOT / "outputs" / "Laboratorio_3_ReservaFESC_Evidencias.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

BURGUNDY = colors.HexColor("#9f1239")
DARK = colors.HexColor("#1e293b")
MUTED = colors.HexColor("#475569")
LIGHT = colors.HexColor("#f8fafc")
BORDER = colors.HexColor("#cbd5e1")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="CoverTitle", parent=styles["Title"], fontName="Helvetica-Bold", fontSize=25, leading=30, textColor=BURGUNDY, spaceAfter=14))
styles.add(ParagraphStyle(name="CoverSub", parent=styles["Normal"], fontSize=12, leading=17, textColor=MUTED, spaceAfter=8))
styles.add(ParagraphStyle(name="H1Custom", parent=styles["Heading1"], fontName="Helvetica-Bold", fontSize=18, leading=22, textColor=BURGUNDY, spaceBefore=6, spaceAfter=10))
styles.add(ParagraphStyle(name="H2Custom", parent=styles["Heading2"], fontName="Helvetica-Bold", fontSize=13, leading=16, textColor=DARK, spaceBefore=8, spaceAfter=6))
styles.add(ParagraphStyle(name="BodyCustom", parent=styles["BodyText"], fontSize=9.6, leading=14, textColor=DARK, spaceAfter=6))
styles.add(ParagraphStyle(name="Small", parent=styles["BodyText"], fontSize=8, leading=11, textColor=MUTED))
styles.add(ParagraphStyle(name="Caption", parent=styles["BodyText"], fontSize=8.5, leading=11, alignment=TA_CENTER, textColor=MUTED, spaceBefore=4))


def p(text, style="BodyCustom"):
    return Paragraph(text, styles[style])


def header_footer(canvas, doc):
    canvas.saveState()
    width, height = letter
    canvas.setFillColor(BURGUNDY)
    canvas.rect(0, height - 0.42 * inch, width, 0.42 * inch, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 8)
    canvas.drawString(0.65 * inch, height - 0.27 * inch, "ReservaFESC - Laboratorio 3")
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 8)
    canvas.drawRightString(width - 0.65 * inch, 0.38 * inch, f"Pagina {doc.page}")
    canvas.restoreState()


def evidence_pair(mobile_name, desktop_name, label):
    mobile = Image(str(EVIDENCE / "capturas" / mobile_name), width=1.9 * inch, height=4.11 * inch)
    desktop = Image(str(EVIDENCE / "capturas" / desktop_name), width=4.25 * inch, height=2.99 * inch)
    table = Table([[mobile, desktop]], colWidths=[2.15 * inch, 4.45 * inch], hAlign="CENTER")
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("BOX", (0, 0), (0, 0), 0.5, BORDER),
        ("BOX", (1, 0), (1, 0), 0.5, BORDER),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    return KeepTogether([p(label, "H1Custom"), table, p("Vista movil: 390 x 844 px. Vista de escritorio: 1280 x 900 px.", "Caption")])


doc = SimpleDocTemplate(
    str(OUTPUT),
    pagesize=letter,
    rightMargin=0.65 * inch,
    leftMargin=0.65 * inch,
    topMargin=0.7 * inch,
    bottomMargin=0.65 * inch,
    title="Laboratorio 3 ReservaFESC - Evidencias",
    author="Equipo ReservaFESC",
)

story = [
    Spacer(1, 0.45 * inch),
    p("DIPLOMADO EN DESARROLLO WEB FULL STACK", "CoverSub"),
    p("Laboratorio 3", "CoverTitle"),
    p("CSS moderno, diseño responsive y tarea obligatoria", "CoverSub"),
    Spacer(1, 0.18 * inch),
    Table([[p("Fecha", "Small"), p("17 de diciembre de 2026", "BodyCustom")],
           [p("Rama verificada", "Small"), p("feature/laboratorio-3", "BodyCustom")],
           [p("Resoluciones", "Small"), p("390, 768 y 1280 px", "BodyCustom")],
           [p("Estado", "Small"), p("Implementado y probado; pendiente de revision y fusion externa", "BodyCustom")]],
          colWidths=[1.4 * inch, 5.25 * inch],
          style=TableStyle([
              ("BACKGROUND", (0, 0), (0, -1), LIGHT),
              ("BOX", (0, 0), (-1, -1), 0.6, BORDER),
              ("INNERGRID", (0, 0), (-1, -1), 0.35, BORDER),
              ("VALIGN", (0, 0), (-1, -1), "TOP"),
              ("LEFTPADDING", (0, 0), (-1, -1), 8),
              ("RIGHTPADDING", (0, 0), (-1, -1), 8),
              ("TOPPADDING", (0, 0), (-1, -1), 7),
              ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
          ])),
    Spacer(1, 0.25 * inch),
    p("Resumen ejecutivo", "H1Custom"),
    p("Se implemento una interfaz mobile-first compartida por aulas, reserva e ingreso. La solucion usa variables CSS, Flexbox, Grid, controles accesibles, foco visible y una media query desde 768 px. Las nueve combinaciones de pagina y ancho se ejecutaron en Chrome sin desbordamiento horizontal."),
    p("El trabajo conserva el flujo por roles: la base CSS precede a tarjetas, formulario y responsive. Los pull requests permanecen abiertos y con revision solicitada; no se marco el trabajo como terminado ni se fusiono desde la cuenta autora."),
    p("Alcance implementado", "H2Custom"),
    p("- CSS organizado en cinco secciones y conectado en todas las paginas.<br/>- Flexbox para encabezado y menu; Grid para tarjetas.<br/>- Formulario de reserva y login reutilizando clases compartidas.<br/>- Pruebas a 390, 768 y 1280 px, validacion HTML y contraste.<br/>- Capturas autenticas y resultados reproducibles."),
    PageBreak(),
    p("Trazabilidad Git y revision", "H1Custom"),
]

rows = [[p("Rol", "Small"), p("Rama", "Small"), p("PR", "Small"), p("Estado", "Small")],
        [p("Base y menu"), p("feature/css-base"), p("#16"), p("Revision solicitada")],
        [p("Tarjetas"), p("feature/css-tarjetas"), p("#17"), p("Apilado sobre base")],
        [p("Formulario"), p("feature/css-formulario"), p("#18"), p("Apilado sobre base")],
        [p("Responsive"), p("feature/css-responsive"), p("#19"), p("Apilado sobre base")],
        [p("Integracion"), p("feature/laboratorio-3"), p("PR final"), p("Pendiente de aprobacion")]]
table = Table(rows, colWidths=[1.25 * inch, 2.35 * inch, 0.65 * inch, 2.25 * inch], repeatRows=1)
table.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), BURGUNDY),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("GRID", (0, 0), (-1, -1), 0.4, BORDER),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, LIGHT]),
    ("LEFTPADDING", (0, 0), (-1, -1), 6),
    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
    ("TOPPADDING", (0, 0), (-1, -1), 6),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
]))
story.extend([
    table,
    Spacer(1, 0.18 * inch),
    p("Verificaciones ejecutadas", "H2Custom"),
    p("- HTML: `html-validate` sin errores para index.html, reserva.html y login.html.<br/>- Responsive: `scrollWidth` igual al ancho visible en las nueve pruebas.<br/>- CSS: hoja cargada en todas las paginas; tres tarjetas detectadas en el listado.<br/>- Accesibilidad: foco de teclado con contorno solido de 3 px; campos obligatorios en reserva y login.<br/>- Contraste: relaciones entre 7.24:1 y 13.98:1 para los pares principales."),
    p("Faltante documentado", "H2Custom"),
    p("El repositorio no contiene un enlace verificable al mockup de Figma. No se invento uno. La fidelidad exacta al archivo externo queda pendiente, aunque los requisitos funcionales y el ejemplo visual de la guia si fueron implementados."),
    PageBreak(),
])

story.append(evidence_pair("index-390.png", "index-1280.png", "Evidencia visual - listado de aulas"))
story.append(PageBreak())
story.append(evidence_pair("reserva-390.png", "reserva-1280.png", "Evidencia visual - reserva"))
story.append(PageBreak())
story.append(evidence_pair("login-390.png", "login-1280.png", "Evidencia visual - ingreso"))
story.extend([
    PageBreak(),
    p("Opcion B4 - contraste de color", "H1Custom"),
])

contrast_rows = [[p("Uso", "Small"), p("Texto", "Small"), p("Fondo", "Small"), p("Relacion", "Small"), p("Resultado", "Small")],
                 [p("Encabezado y botones"), p("#ffffff"), p("#9f1239"), p("8.02:1"), p("AA y AAA")],
                 [p("Texto principal"), p("#1e293b"), p("#f8fafc"), p("13.98:1"), p("AA y AAA")],
                 [p("Texto secundario"), p("#475569"), p("#f8fafc"), p("7.24:1"), p("AA y AAA")],
                 [p("Encabezados"), p("#881337"), p("#f8fafc"), p("9.14:1"), p("AA y AAA")]]
contrast = Table(contrast_rows, colWidths=[2.2 * inch, 1 * inch, 1 * inch, 1 * inch, 1.2 * inch], repeatRows=1)
contrast.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), BURGUNDY),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
    ("GRID", (0, 0), (-1, -1), 0.4, BORDER),
    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, LIGHT]),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("LEFTPADDING", (0, 0), (-1, -1), 6),
    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
    ("TOPPADDING", (0, 0), (-1, -1), 7),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
]))
story.extend([
    contrast,
    Spacer(1, 0.18 * inch),
    p("El contraste alto conserva la legibilidad en pantallas pequenas y bajo luz ambiental intensa. La variante implementada supera el umbral de 4.5:1 para texto normal en todos los pares principales."),
    p("Conclusion", "H1Custom"),
    p("La implementacion satisface los requisitos tecnicos verificables del Laboratorio 3 y su tarea obligatoria. El cierre formal depende de dos acciones externas: facilitar el Figma real para comparar fidelidad exacta y obtener aprobacion/fusion por otra persona. Hasta entonces, las historias y PR permanecen honestamente en revision."),
])

doc.build(story, onFirstPage=header_footer, onLaterPages=header_footer)
print(OUTPUT)
