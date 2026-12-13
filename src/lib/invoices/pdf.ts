import { readFile } from 'node:fs/promises'
import path from 'node:path'
import fontkit from '@pdf-lib/fontkit'
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib'
import { INVOICE_KIND_TITLES, formatRupees } from './gst'
import type { InvoiceDocument, InvoiceParty } from './types'
import { amountInWords } from './words'

// ============================================================
// Invoice PDF (A4) in the usual Indian layout: seller block, document
// title, invoice meta, bill-to, item table with HSN/SAC and GST rate,
// tax breakup (CGST/SGST or IGST), round-off, amount in words, bank /
// UPI details, terms, and the authorised-signatory line.
//
// The font is Geist (SIL OFL, see fonts/OFL-LICENSE.txt): unlike the
// PDF standard fonts it has the ₹ sign. It has no Devanagari, so text in
// other scripts is replaced with "?" rather than printing empty boxes.
// The font files are bundled for the invoice routes via
// `outputFileTracingIncludes` in next.config.ts.
// ============================================================

const FONT_DIR = path.join(process.cwd(), 'src', 'lib', 'invoices', 'fonts')

let fontBytes: Promise<[Buffer, Buffer]> | null = null
function loadFonts(): Promise<[Buffer, Buffer]> {
  fontBytes ??= Promise.all([
    readFile(path.join(FONT_DIR, 'Geist-Regular.ttf')),
    readFile(path.join(FONT_DIR, 'Geist-Bold.ttf')),
  ])
  return fontBytes
}

const A4: [number, number] = [595.28, 841.89]
const MARGIN = 40
const WIDTH = A4[0] - MARGIN * 2

const INK = rgb(0.11, 0.13, 0.15)
const MUTED = rgb(0.4, 0.43, 0.47)
const LINE = rgb(0.8, 0.82, 0.85)
const HEAD_FILL = rgb(0.93, 0.96, 0.95)
const ACCENT = rgb(0.04, 0.36, 0.31)

interface Column {
  key: 'n' | 'item' | 'hsn' | 'qty' | 'rate' | 'taxable' | 'gst' | 'amount'
  title: string
  width: number
  align: 'left' | 'right'
}

const COLUMNS: Column[] = [
  { key: 'n', title: '#', width: 20, align: 'left' },
  { key: 'item', title: 'Item', width: 165, align: 'left' },
  { key: 'hsn', title: 'HSN/SAC', width: 50, align: 'left' },
  { key: 'qty', title: 'Qty', width: 45, align: 'right' },
  { key: 'rate', title: 'Rate', width: 60, align: 'right' },
  { key: 'taxable', title: 'Taxable', width: 65, align: 'right' },
  { key: 'gst', title: 'GST', width: 35, align: 'right' },
  { key: 'amount', title: 'Amount', width: 75, align: 'right' },
]

class Writer {
  page!: PDFPage
  y = 0
  private supported: Set<number>

  constructor(
    private doc: PDFDocument,
    readonly regular: PDFFont,
    readonly bold: PDFFont,
  ) {
    this.supported = new Set(regular.getCharacterSet())
    this.newPage()
  }

  newPage() {
    this.page = this.doc.addPage(A4)
    this.y = A4[1] - MARGIN
  }

  /** Start a new page when fewer than `needed` points remain. */
  ensure(needed: number): boolean {
    if (this.y - needed < MARGIN + 20) {
      this.newPage()
      return true
    }
    return false
  }

  /** Replace characters the font can't draw. */
  clean(text: string): string {
    let out = ''
    for (const ch of text.replace(/\r/g, '')) {
      const cp = ch.codePointAt(0)!
      out += ch === '\n' || this.supported.has(cp) ? ch : '?'
    }
    return out
  }

  width(text: string, size: number, font = this.regular): number {
    return font.widthOfTextAtSize(this.clean(text), size)
  }

  /** Greedy word wrap to `maxWidth`, honouring explicit newlines. */
  wrap(text: string, size: number, maxWidth: number, font = this.regular): string[] {
    const lines: string[] = []
    for (const para of this.clean(text).split('\n')) {
      let line = ''
      for (const word of para.split(/\s+/).filter(Boolean)) {
        const candidate = line ? `${line} ${word}` : word
        if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
          line = candidate
          continue
        }
        if (line) lines.push(line)
        // A single word longer than the column: hard-break it.
        let rest = word
        while (font.widthOfTextAtSize(rest, size) > maxWidth && rest.length > 1) {
          let cut = rest.length - 1
          while (cut > 1 && font.widthOfTextAtSize(rest.slice(0, cut), size) > maxWidth) cut--
          lines.push(rest.slice(0, cut))
          rest = rest.slice(cut)
        }
        line = rest
      }
      lines.push(line)
    }
    return lines
  }

  text(
    text: string,
    x: number,
    y: number,
    opts: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; align?: 'left' | 'right'; width?: number } = {},
  ) {
    const size = opts.size ?? 9
    const font = opts.font ?? this.regular
    const clean = this.clean(text)
    const dx =
      opts.align === 'right' && opts.width !== undefined
        ? opts.width - font.widthOfTextAtSize(clean, size)
        : 0
    this.page.drawText(clean, { x: x + dx, y, size, font, color: opts.color ?? INK })
  }

  /** Draw wrapped lines downward from the current y; returns the height used. */
  block(
    text: string,
    x: number,
    maxWidth: number,
    opts: { size?: number; font?: PDFFont; color?: ReturnType<typeof rgb>; leading?: number } = {},
  ): number {
    const size = opts.size ?? 9
    const leading = opts.leading ?? size + 3
    const lines = this.wrap(text, size, maxWidth, opts.font)
    lines.forEach((line, i) => {
      this.text(line, x, this.y - size - i * leading, { ...opts, size })
    })
    return lines.length * leading
  }

  rule(y: number, x1 = MARGIN, x2 = MARGIN + WIDTH, color = LINE, thickness = 0.6) {
    this.page.drawLine({ start: { x: x1, y }, end: { x: x2, y }, thickness, color })
  }
}

function partyLines(p: InvoiceParty): string[] {
  const lines: string[] = []
  if (p.address) lines.push(p.address)
  if (p.phone) lines.push(`Phone: ${p.phone}`)
  if (p.email) lines.push(`Email: ${p.email}`)
  if (p.gstin) lines.push(`GSTIN: ${p.gstin}`)
  if (p.stateName) lines.push(`State: ${p.stateName}${p.stateCode ? ` (${p.stateCode})` : ''}`)
  return lines
}

function formatQty(q: number): string {
  return Number.isInteger(q) ? String(q) : q.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

/** Render an invoice to PDF bytes. */
export async function renderInvoicePdf(inv: InvoiceDocument): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)
  const [regularBytes, boldBytes] = await loadFonts()
  const regular = await doc.embedFont(regularBytes, { subset: true })
  const bold = await doc.embedFont(boldBytes, { subset: true })
  doc.setTitle(`${INVOICE_KIND_TITLES[inv.kind]} ${inv.number}`)
  doc.setAuthor(inv.seller.name)
  doc.setCreator('FolloUp')
  doc.setProducer('FolloUp')

  const w = new Writer(doc, regular, bold)
  const { totals } = inv
  const title = INVOICE_KIND_TITLES[inv.kind]

  // ---------- Header: seller (left), title + meta (right) ----------
  const leftW = WIDTH * 0.58
  const rightX = MARGIN + leftW + 10
  const rightW = WIDTH - leftW - 10
  const top = w.y

  let used = w.block(inv.seller.name, MARGIN, leftW, { size: 15, font: bold, leading: 18 })
  w.y -= used + 2
  for (const line of partyLines(inv.seller)) {
    used = w.block(line, MARGIN, leftW, { size: 8.5, color: MUTED })
    w.y -= used
  }
  const leftBottom = w.y

  w.y = top
  w.text(title.toUpperCase(), rightX, w.y - 15, { size: 14, font: bold, color: ACCENT, align: 'right', width: rightW })
  let metaY = w.y - 34
  const meta: [string, string][] = [
    [inv.kind === 'proforma' ? 'Proforma No.' : 'Invoice No.', inv.number],
    ['Date', formatDate(inv.issueDate)],
  ]
  if (inv.placeOfSupply) {
    meta.push(['Place of supply', `${inv.placeOfSupply.name} (${inv.placeOfSupply.code})`])
  }
  for (const [label, value] of meta) {
    w.text(label, rightX, metaY, { size: 8.5, color: MUTED })
    w.text(value, rightX, metaY, { size: 8.5, font: bold, align: 'right', width: rightW })
    metaY -= 13
  }

  w.y = Math.min(leftBottom, metaY) - 10
  w.rule(w.y, MARGIN, MARGIN + WIDTH, ACCENT, 1)
  w.y -= 8

  // ---------- Bill to ----------
  w.text('BILL TO', MARGIN, w.y - 9, { size: 8, font: bold, color: MUTED })
  w.y -= 13
  used = w.block(inv.buyer.name, MARGIN, WIDTH, { size: 10.5, font: bold, leading: 14 })
  w.y -= used
  for (const line of partyLines(inv.buyer)) {
    used = w.block(line, MARGIN, WIDTH, { size: 8.5, color: MUTED })
    w.y -= used
  }
  w.y -= 10

  // ---------- Items table ----------
  const drawHeader = () => {
    const h = 18
    w.page.drawRectangle({ x: MARGIN, y: w.y - h, width: WIDTH, height: h, color: HEAD_FILL })
    let x = MARGIN
    for (const c of COLUMNS) {
      w.text(c.title, x + 4, w.y - 12.5, { size: 8, font: bold, align: c.align, width: c.width - 8 })
      x += c.width
    }
    w.y -= h
  }
  drawHeader()

  totals.lines.forEach((line, i) => {
    const extras = [
      line.sku ? `SKU: ${line.sku}` : null,
      line.discountPaise > 0 ? `Discount: ${formatRupees(line.discountPaise)}` : null,
    ].filter(Boolean)
    const itemText = [line.description, ...extras].join('\n')
    const itemLines = w.wrap(itemText, 8.5, COLUMNS[1].width - 8)
    const rowH = Math.max(1, itemLines.length) * 11.5 + 8
    if (w.ensure(rowH)) drawHeader()

    const cells: Record<Column['key'], string> = {
      n: String(i + 1),
      item: '',
      hsn: line.hsnSac ?? '',
      qty: `${formatQty(line.quantity)} ${line.unit}`,
      rate: formatRupees(line.unitPricePaise).replace('₹', ''),
      taxable: formatRupees(line.taxablePaise).replace('₹', ''),
      gst: `${line.gstRate}%`,
      amount: formatRupees(line.totalPaise).replace('₹', ''),
    }
    let x = MARGIN
    for (const c of COLUMNS) {
      if (c.key === 'item') {
        // Description in ink; the SKU / discount lines after it muted.
        const descLines = w.wrap(line.description, 8.5, c.width - 8).length
        itemLines.forEach((l, li) => {
          w.text(l, x + 4, w.y - 12 - li * 11.5, {
            size: 8.5,
            color: li < descLines ? INK : MUTED,
          })
        })
      } else {
        w.text(cells[c.key], x + 4, w.y - 12, { size: 8.5, align: c.align, width: c.width - 8 })
      }
      x += c.width
    }
    w.y -= rowH
    w.rule(w.y)
  })

  // ---------- Totals ----------
  const rows: [string, string, boolean][] = [['Taxable amount', formatRupees(totals.taxablePaise), false]]
  if (totals.chargesGst) {
    if (totals.intraState) {
      rows.push(['CGST', formatRupees(totals.cgstPaise), false])
      rows.push(['SGST', formatRupees(totals.sgstPaise), false])
    } else {
      rows.push(['IGST', formatRupees(totals.igstPaise), false])
    }
  }
  if (totals.roundOffPaise !== 0) {
    rows.push(['Round off', formatRupees(totals.roundOffPaise), false])
  }
  rows.push(['Total', formatRupees(totals.grandTotalPaise), true])

  w.ensure(rows.length * 15 + 40)
  const totalsX = MARGIN + WIDTH * 0.55
  const totalsW = WIDTH * 0.45
  w.y -= 6
  for (const [label, value, strong] of rows) {
    if (strong) {
      w.page.drawRectangle({ x: totalsX, y: w.y - 17, width: totalsW, height: 19, color: HEAD_FILL })
    }
    const font = strong ? bold : regular
    const size = strong ? 10.5 : 9
    w.text(label, totalsX + 6, w.y - 12.5, { size, font })
    w.text(value, totalsX, w.y - 12.5, { size, font, align: 'right', width: totalsW - 6 })
    w.y -= strong ? 21 : 15
  }

  w.y -= 4
  w.ensure(30)
  w.text('Amount in words', MARGIN, w.y - 9, { size: 8, font: bold, color: MUTED })
  w.y -= 12
  used = w.block(amountInWords(totals.grandTotalPaise), MARGIN, WIDTH, { size: 9.5, font: bold })
  w.y -= used + 10

  // ---------- Footer sections ----------
  const section = (heading: string, body: string | null | undefined) => {
    if (!body || !body.trim()) return
    const lines = w.wrap(body, 8.5, WIDTH)
    w.ensure(lines.length * 11.5 + 20)
    w.text(heading, MARGIN, w.y - 9, { size: 8, font: bold, color: MUTED })
    w.y -= 12
    w.y -= w.block(body, MARGIN, WIDTH, { size: 8.5 })
    w.y -= 8
  }
  const payment = [inv.seller.bankDetails, inv.seller.upiId ? `UPI: ${inv.seller.upiId}` : null]
    .filter(Boolean)
    .join('\n')
  section('Payment details', payment)
  section('Notes', inv.notes)
  section('Terms & conditions', inv.seller.terms)

  // ---------- Signatory + disclaimer ----------
  w.ensure(60)
  w.y -= 10
  w.text(`For ${inv.seller.name}`, MARGIN, w.y - 9, { size: 9, font: bold, align: 'right', width: WIDTH })
  w.y -= 40
  w.text('Authorised Signatory', MARGIN, w.y - 9, { size: 8.5, color: MUTED, align: 'right', width: WIDTH })
  w.y -= 24
  const disclaimer =
    inv.kind === 'proforma'
      ? 'This is a proforma invoice (quotation), not a tax invoice. Prices are valid subject to availability.'
      : 'This is a computer-generated invoice.'
  w.text(disclaimer, MARGIN, w.y - 9, { size: 7.5, color: MUTED })

  // Page numbers once the page count is known.
  const pages = doc.getPages()
  if (pages.length > 1) {
    pages.forEach((p, i) => {
      const label = `Page ${i + 1} of ${pages.length}`
      p.drawText(label, {
        x: MARGIN + WIDTH - regular.widthOfTextAtSize(label, 7.5),
        y: MARGIN - 18,
        size: 7.5,
        font: regular,
        color: MUTED,
      })
    })
  }

  return doc.save()
}
