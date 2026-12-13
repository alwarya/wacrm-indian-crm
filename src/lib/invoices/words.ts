// Amount in words, Indian numbering (thousand, lakh, crore), as printed
// on Indian invoices: "Rupees One Lakh Twenty Thousand and Fifty Paise Only".

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
]
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']

function belowHundred(n: number): string {
  if (n < 20) return ONES[n]
  return [TENS[Math.floor(n / 10)], ONES[n % 10]].filter(Boolean).join(' ')
}

function belowThousand(n: number): string {
  const hundreds = Math.floor(n / 100)
  const rest = n % 100
  return [hundreds ? `${ONES[hundreds]} Hundred` : '', rest ? belowHundred(rest) : '']
    .filter(Boolean)
    .join(' ')
}

/** Whole number in words using crore / lakh / thousand. 0 → "Zero". */
export function integerToIndianWords(value: number): string {
  let n = Math.floor(Math.abs(value))
  if (n === 0) return 'Zero'
  const parts: string[] = []
  const crore = Math.floor(n / 10_000_000)
  n %= 10_000_000
  const lakh = Math.floor(n / 100_000)
  n %= 100_000
  const thousand = Math.floor(n / 1000)
  n %= 1000
  // Crores can exceed 99 (e.g. 150 crore), so recurse for that part.
  if (crore) parts.push(`${integerToIndianWords(crore)} Crore`)
  if (lakh) parts.push(`${belowHundred(lakh)} Lakh`)
  if (thousand) parts.push(`${belowHundred(thousand)} Thousand`)
  if (n) parts.push(belowThousand(n))
  return parts.join(' ')
}

/** An amount in paise, in words: "Rupees … and … Paise Only". */
export function amountInWords(paise: number): string {
  const total = Math.round(Math.abs(paise))
  const rupees = Math.floor(total / 100)
  const p = total % 100
  const rupeePart = `Rupees ${integerToIndianWords(rupees)}`
  return p ? `${rupeePart} and ${belowHundred(p)} Paise Only` : `${rupeePart} Only`
}
