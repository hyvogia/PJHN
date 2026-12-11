import brd1Img from '../assets/img/brd1.png'
import brd2Img from '../assets/img/brd2.png'
import brst1Img from '../assets/img/brst1.png'
import crbx1Img from '../assets/img/crbx1.png'
import httr1Img from '../assets/img/httr1.png'
import pabg1Img from '../assets/img/pabg1.png'
import pabg2Img from '../assets/img/pabg2.png'
import pobg1Img from '../assets/img/pobg1.png'
import prtk1Img from '../assets/img/prtk1.png'
import prtk2Img from '../assets/img/prtk2.png'
import pt1Img from '../assets/img/pt1.png'
import w1Img from '../assets/img/w1.png'

const productRows = [
  [
    { img: w1Img, title: 'Woven' },
    { img: pt1Img, title: 'Printed' },
    { img: brd1Img, title: 'Heat Pressed' },
  ],
  [
    { img: brst1Img, title: 'Barcode Sticker' },
    { img: prtk1Img, title: 'Price Ticket' },
    { img: brd2Img, title: 'Care Content' },
  ],
  [
    { img: httr1Img, title: 'Heat Transfer' },
    { img: prtk2Img, title: 'Intergrated Hangtag' },
    { img: pabg1Img, title: 'Paper Bag' },
  ],
  [
    { img: crbx1Img, title: 'Carton Boxes' },
    { img: pabg2Img, title: 'Paper Bag' },
    { img: pobg1Img, title: 'Polybag' },
  ],
]

const ttrHeaders = [
  'TTR Code',
  'Description',
  'Color',
  'Film Thickness',
  'Total Thickness',
  'Melting Point',
  'Recommended Substrates',
]

const ttrRows = [
  [
    'ACE8330',
    'Premium Wax',
    'Black',
    '4.5 μm ± 0.1 μm',
    '7.4 μm ± 0.3 μm',
    '70°C / 158°F',
    'Coated / Uncoated label / paper',
  ],
  [
    'ACE8350',
    'Super Wax Resin',
    'Black',
    '4.5 μm ± 0.1 μm',
    '6.9 μm ± 0.1 μm',
    '75°C / 167°F',
    'Matte / Semi-gloss / High gloss paper',
  ],
  [
    'ACE8370',
    'High Mechanical Durability Resin',
    'Black',
    '4.5 μm ± 0.1 μm',
    '8.7 μm ± 0.3 μm',
    '125°C / 257°F',
    'PVC, Silver Film, PP, PET',
  ],
  [
    'ACE8380',
    'Care Label Resin',
    'Black',
    '4.5 μm ± 0.1 μm',
    '5.9 μm ± 0.3 μm',
    '90°C / 194°F',
    'Textile label (Nylon, Satin), PP / PE Film',
  ],
]

const facilityHeaders = [
  'Product',
  'Facility',
  'Monthly Capacity',
  'Standard Leadtime',
]

const facilityRows = [
  {
    product: 'Paper printing',
    facilities: [
      '- Offset 4C - 2 MC',
      '- Digital printer - 1 MC',
      '- Box folding - 2 MC',
    ],
    capacity: ['Hangtag - 2Mpcs', 'Paper boxes - 1Mpcs'],
    leadtime: '10 - 14 WDS',
  },
  {
    product: 'Barcode sticker',
    facilities: ['- 4 Thermal printer', '- Digital printer - 1 MC'],
    capacity: ['3Mpcs'],
    leadtime: '3 - 5 WDS',
  },
  {
    product: 'Fabric printed label',
    facilities: [
      '- Rotary printer - 3 MC',
      '- Screen printer - 2 MC',
      '- Cut & fold - 5 MC',
    ],
    capacity: ['3Mpcs'],
    leadtime: '5 - 7 WDS',
  },
  {
    product: 'Woven label',
    facilities: [
      '- Taffeta loom - 6 MC',
      '- Satin loom - 2 MC',
      '- Cut & fold - 4 MC',
    ],
    capacity: ['3Mpcs'],
    leadtime: '8 - 10 WDS',
  },
  {
    product: 'Heat transfer label',
    facilities: ['- Semi auto printer - 4 MC', '- Manual print line - 3 MC'],
    capacity: ['3Mpcs'],
    leadtime: '8 - 10 WDS',
  },
]

const tableClass =
  'my-5 block w-full min-w-[400px] border-collapse overflow-x-auto text-left text-[16px] md:table'
const thClass = 'border border-[#ddd] bg-[#8BC34A] p-3 text-white uppercase'
const tdClass = 'border border-[#ddd] p-3 break-words'
const trClass = 'even:bg-[#f9f9f9] hover:bg-[#f1f1f1]'
const productCardClass =
  'mb-[5%] box-border flex basis-[31%] flex-col items-center rounded-[10px] bg-white p-3 text-center transition-[transform,box-shadow] duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_12px_24px_rgba(0,0,0,0.2)]'

function Home() {
  return (
    <>
      {/* ---------- Products ---------- */}
      <section className="mx-auto w-[80%] pt-[100px] text-center">
        <h1 className="text-[36px] font-semibold">Our Products</h1>
        {productRows.map((row, rowIdx) => (
          <div key={rowIdx} className="mt-[5%] flex flex-col justify-between md:flex-row">
            {row.map((product) => (
              <div key={`${product.title}-${product.img}`} className={productCardClass}>
                <img src={product.img} alt="" className="block aspect-[4/3] w-full rounded-[10px] object-cover object-center" />
                <h3 className="mt-4 mb-[15px] text-center text-[1.17em] font-semibold">{product.title}</h3>
              </div>
            ))}
          </div>
        ))}
      </section>

      {/* ---------- In-Printing ---------- */}
      <div className="inprtg">
        <section className="mx-auto w-[80%] pt-[100px] text-center">
          <h1 className="text-[36px] font-semibold">In-Printing Solutions</h1>

          <div className="mt-[5%] flex flex-col justify-between md:flex-row">
            <div className="mb-[5%] basis-full rounded-[10px] text-left">
              {/* <img src="/img/ips_ttr.png" alt="" /> */}
              <table className={tableClass}>
                <thead>
                  <tr>
                    {ttrHeaders.map((header) => (
                      <th key={header} className={thClass}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ttrRows.map((row) => (
                    <tr key={row[0]} className={trClass}>
                      {row.map((cell, idx) => (
                        <td key={idx} className={tdClass}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3 className="mt-4 mb-[15px] text-center text-[1.17em] font-semibold">IPS with TTR Ink Ribbon</h3>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- Facility ---------- */}
      <section className="mx-auto w-[80%] pt-[100px] text-center">
        <h1 className="text-[36px] font-semibold">Facility</h1>

        <div className="mt-[5%] flex flex-col justify-between md:flex-row">
          <div className="mb-[5%] basis-full rounded-[10px] text-left">
            <table className={tableClass}>
              <thead>
                <tr>
                  {facilityHeaders.map((header) => (
                    <th key={header} className={thClass}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {facilityRows.map((row) => (
                  <tr key={row.product} className={trClass}>
                    <td className={tdClass}>{row.product}</td>
                    <td className={tdClass}>
                      {row.facilities.map((line, idx) => (
                        <span key={line}>
                          {idx > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </td>
                    <td className={tdClass}>
                      {row.capacity.map((line, idx) => (
                        <span key={line}>
                          {idx > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </td>
                    <td className={tdClass}>{row.leadtime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
