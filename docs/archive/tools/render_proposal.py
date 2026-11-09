"""Render the coach proposal from its Markdown source using ReportLab."""

from pathlib import Path
import re
from html import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak,
)


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "proposal.md"
OUTPUT = ROOT / "output/pdf/philippine-rights-learning-proposal.pdf"
FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")
for name, filename in (
    ("Proposal", "DejaVuSans.ttf"),
    ("Proposal-Bold", "DejaVuSans-Bold.ttf"),
    ("Proposal-Italic", "DejaVuSans-Oblique.ttf"),
    ("Proposal-BoldItalic", "DejaVuSans-BoldOblique.ttf"),
):
    pdfmetrics.registerFont(TTFont(name, str(FONT_DIR / filename)))
pdfmetrics.registerFontFamily(
    "Proposal", normal="Proposal", bold="Proposal-Bold",
    italic="Proposal-Italic", boldItalic="Proposal-BoldItalic",
)

NAVY = colors.HexColor("#142D3B")
TEAL = colors.HexColor("#14766D")
INK = colors.HexColor("#263844")
MUTED = colors.HexColor("#63717A")
PALE = colors.HexColor("#EDF5F3")
RULE = colors.HexColor("#D6E1E2")
WIDTH, HEIGHT = A4
MARGIN = 45
CONTENT_WIDTH = WIDTH - 2 * MARGIN

styles = {
    "title": ParagraphStyle(
        "Title", fontName="Proposal-Bold", fontSize=26, leading=31,
        textColor=NAVY, spaceAfter=12,
    ),
    "meta": ParagraphStyle(
        "Meta", fontName="Proposal", fontSize=8.3, leading=12,
        textColor=MUTED, spaceAfter=15,
    ),
    "h2": ParagraphStyle(
        "Heading", fontName="Proposal-Bold", fontSize=11.7, leading=16,
        textColor=NAVY, spaceBefore=11, spaceAfter=6, keepWithNext=True,
    ),
    "body": ParagraphStyle(
        "Body", fontName="Proposal", fontSize=9.6, leading=13.5,
        textColor=INK, spaceAfter=7, alignment=TA_LEFT,
        allowWidows=0, allowOrphans=0,
    ),
    "bullet": ParagraphStyle(
        "Bullet", fontName="Proposal", fontSize=9.6, leading=13.5,
        textColor=INK, leftIndent=12, bulletIndent=0, spaceAfter=6,
        allowWidows=0, allowOrphans=0,
    ),
    "quote": ParagraphStyle(
        "Quote", fontName="Proposal-Bold", fontSize=12, leading=17,
        textColor=TEAL,
    ),
    "cell": ParagraphStyle(
        "Cell", fontName="Proposal", fontSize=9.1, leading=12.5,
        textColor=INK,
    ),
    "cellhead": ParagraphStyle(
        "CellHead", fontName="Proposal-Bold", fontSize=9.1, leading=12.5,
        textColor=colors.white,
    ),
    "ref": ParagraphStyle(
        "Reference", fontName="Proposal", fontSize=8.0, leading=11.3,
        textColor=MUTED, leftIndent=10, bulletIndent=0, spaceAfter=4,
    ),
}


def inline(text):
    text = escape(text)
    text = re.sub(
        r"\[([^\]]+)\]\((https?://[^)]+)\)",
        lambda m: f'<a href="{m[2]}" color="#14766D">{m[1]}</a>', text,
    )
    return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)


def furniture(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(TEAL)
    canvas.rect(MARGIN, HEIGHT - 30, 27, 3, fill=1, stroke=0)
    canvas.setFont("Proposal", 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawString(MARGIN + 35, HEIGHT - 31, "AIdeathon 2026  /  Coach proposal")
    canvas.setStrokeColor(RULE)
    canvas.setLineWidth(0.5)
    canvas.line(MARGIN, 36, WIDTH - MARGIN, 36)
    canvas.setFont("Proposal", 7.2)
    canvas.drawString(MARGIN, 23, "Philippine Rights Learning App  |  November 8, 2026")
    canvas.drawRightString(WIDTH - MARGIN, 23, str(doc.page))
    canvas.restoreState()


def render():
    lines = SOURCE.read_text().splitlines()
    story = []
    i = 0
    references = False
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
        if line == "<!-- pagebreak -->":
            story.append(PageBreak())
        elif line.startswith("# "):
            story.append(Paragraph(inline(line[2:]), styles["title"]))
        elif line.startswith("## "):
            references = line == "## Reference starting points"
            story.append(Paragraph(inline(line[3:]), styles["h2"]))
        elif line.startswith("> "):
            block = Table(
                [[Paragraph(inline(line[2:]), styles["quote"])]],
                colWidths=[CONTENT_WIDTH],
            )
            block.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, -1), PALE),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 10),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ]))
            story.extend([block, Spacer(1, 3)])
        elif line.startswith("| "):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [cell.strip() for cell in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r"[:\- ]+", cell) for cell in cells):
                    style = styles["cellhead"] if not rows else styles["cell"]
                    rows.append([Paragraph(inline(cell), style) for cell in cells])
                i += 1
            table = Table(rows, colWidths=[105, CONTENT_WIDTH - 105], repeatRows=1)
            table.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, 0), NAVY),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [PALE, colors.white]),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 10),
                ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                ("LINEBELOW", (0, -1), (-1, -1), 0.5, RULE),
            ]))
            story.extend([table, Spacer(1, 9)])
            continue
        elif line.startswith("- "):
            style = styles["ref"] if references else styles["bullet"]
            story.append(Paragraph(inline(line[2:]), style, bulletText="•"))
        elif i == 2 and line.startswith("**AIdeathon"):
            story.append(Paragraph(inline(line.replace("**", "")), styles["meta"]))
        else:
            paragraph = [line]
            while i + 1 < len(lines) and lines[i + 1].strip():
                following = lines[i + 1].strip()
                if following.startswith(("#", "- ", "|", ">", "<!--")):
                    break
                if re.match(r"\d+\. ", following):
                    break
                paragraph.append(following)
                i += 1
            story.append(Paragraph(inline(" ".join(paragraph)), styles["body"]))
        i += 1

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = SimpleDocTemplate(
        str(OUTPUT), pagesize=A4,
        rightMargin=MARGIN, leftMargin=MARGIN, topMargin=49, bottomMargin=49,
        title="Philippine Rights Learning App - AIdeathon Project Proposal",
        author="AIdeathon Project Team",
        subject="Coach review: Philippine rights education and situational AI assistant",
        pageCompression=1,
    )
    document.build(story, onFirstPage=furniture, onLaterPages=furniture)
    print(OUTPUT)


if __name__ == "__main__":
    render()
