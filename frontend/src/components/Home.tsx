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

function Home() {
  return (
    <>

      {/* ---------- Products ---------- */}
      <section className="products">
        <h1>Our Products</h1>
        <div className="row">
          <div className="product-col">
            <img src={w1Img} alt="" />
            <h3>Woven</h3>
          </div>
          <div className="product-col">
            <img src={pt1Img} alt="" />
            <h3>Printed</h3>
          </div>
          <div className="product-col">
            <img src={brd1Img} alt="" />
            <h3>Heat Pressed</h3>
          </div>
        </div>
        <div className="row">
          <div className="product-col">
            <img src={brst1Img} alt="" />
            <h3>Barcode Sticker</h3>
          </div>
          <div className="product-col">
            <img src={prtk1Img} alt="" />
            <h3>Price Ticket</h3>
          </div>
          <div className="product-col">
            <img src={brd2Img} alt="" />
            <h3>Care Content</h3>
          </div>
        </div>
        <div className="row">
          <div className="product-col">
            <img src={httr1Img} alt="" />
            <h3>Heat Transfer</h3>
          </div>
          <div className="product-col">
            <img src={prtk2Img} alt="" />
            <h3>Intergrated Hangtag</h3>
          </div>
          <div className="product-col">
            <img src={pabg1Img} alt="" />
            <h3>Paper Bag</h3>
          </div>
        </div>
        <div className="row">
          <div className="product-col">
            <img src={crbx1Img} alt="" />
            <h3>Carton Boxes</h3>
          </div>
          <div className="product-col">
            <img src={pabg2Img} alt="" />
            <h3>Paper Bag</h3>
          </div>
          <div className="product-col">
            <img src={pobg1Img} alt="" />
            <h3>Polybag</h3>
          </div>
        </div>
      </section>

      {/* ---------- In-Printing ---------- */}
      <div className="inprtg">
        <section className="inprinting">
          <h1>In-Printing Solutions</h1>

          <div className="row">
            <div className="inprinting-col">
              {/* <img src="/img/ips_ttr.png" alt="" /> */}
              <table className="responsive-table">
                <thead>
                  <tr>
                    <th>TTR Code</th>
                    <th>Description</th>
                    <th>Color</th>
                    <th>Film Thickness</th>
                    <th>Total Thickness</th>
                    <th>Melting Point</th>
                    <th>Recommended Substrates</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>ACE8330</td>
                    <td>Premium Wax</td>
                    <td>Black</td>
                    <td>4.5 μm ± 0.1 μm</td>
                    <td>7.4 μm ± 0.3 μm</td>
                    <td>70°C / 158°F</td>
                    <td>Coated / Uncoated label / paper</td>
                  </tr>
                  <tr>
                    <td>ACE8350</td>
                    <td>Super Wax Resin</td>
                    <td>Black</td>
                    <td>4.5 μm ± 0.1 μm</td>
                    <td>6.9 μm ± 0.1 μm</td>
                    <td>75°C / 167°F</td>
                    <td>Matte / Semi-gloss / High gloss paper</td>
                  </tr>
                  <tr>
                    <td>ACE8370</td>
                    <td>High Mechanical Durability Resin</td>
                    <td>Black</td>
                    <td>4.5 μm ± 0.1 μm</td>
                    <td>8.7 μm ± 0.3 μm</td>
                    <td>125°C / 257°F</td>
                    <td>PVC, Silver Film, PP, PET</td>
                  </tr>
                  <tr>
                    <td>ACE8380</td>
                    <td>Care Label Resin</td>
                    <td>Black</td>
                    <td>4.5 μm ± 0.1 μm</td>
                    <td>5.9 μm ± 0.3 μm</td>
                    <td>90°C / 194°F</td>
                    <td>Textile label (Nylon, Satin), PP / PE Film</td>
                  </tr>
                </tbody>
              </table>
              <h3>IPS with TTR Ink Ribbon</h3>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- Facility ---------- */}
      <section className="inprinting">
        <h1>Facility</h1>

        <div className="row">
          <div className="inprinting-col">
            <table className="responsive-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Facility</th>
                  <th>Monthly Capacity</th>
                  <th>Standard Leadtime</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Paper printing</td>
                  <td>
                    - Offset 4C - 2 MC
                    <br />
                    - Digital printer - 1 MC
                    <br />
                    - Box folding - 2 MC
                  </td>
                  <td>
                    Hangtag - 2Mpcs
                    <br />
                    Paper boxes - 1Mpcs
                  </td>
                  <td>10 - 14 WDS</td>
                </tr>
                <tr>
                  <td>Barcode sticker</td>
                  <td>
                    - 4 Thermal printer
                    <br />
                    - Digital printer - 1 MC
                  </td>
                  <td>3Mpcs</td>
                  <td>3 - 5 WDS</td>
                </tr>
                <tr>
                  <td>Fabric printed label</td>
                  <td>
                    - Rotary printer - 3 MC
                    <br />
                    - Screen printer - 2 MC
                    <br />
                    - Cut &amp; fold - 5 MC
                  </td>
                  <td>3Mpcs</td>
                  <td>5 - 7 WDS</td>
                </tr>
                <tr>
                  <td>Woven label</td>
                  <td>
                    - Taffeta loom - 6 MC
                    <br />
                    - Satin loom - 2 MC
                    <br />
                    - Cut &amp; fold - 4 MC
                  </td>
                  <td>3Mpcs</td>
                  <td>8 - 10 WDS</td>
                </tr>
                <tr>
                  <td>Heat transfer label</td>
                  <td>
                    - Semi auto printer - 4 MC
                    <br />
                    - Manual print line - 3 MC
                  </td>
                  <td>3Mpcs</td>
                  <td>8 - 10 WDS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
