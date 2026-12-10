function Contact() {
  return (
    <>
      {/* ---------- Contact Us ---------- */}
      <section className="contact-location">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17021.276228446237!2d106.82762665422128!3d10.844396528934974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317520c0fc8a391d%3A0xfdf215123377cc02!2sVinhomes%20Grand%20Park%2C%20Long%20Binh%2C%20Ho%20Chi%20Minh%2C%20Vietnam!5e1!3m2!1sen!2sus!4v1786111026953!5m2!1sen!2sus"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Office Location Map"
        ></iframe>
      </section>

      <section className="contact-us">
        <div className="row">
          <div className="contact-col">
            <div>
              <i className="fa fa-home"></i>
              <span>
                <h5>S503.1415 Building, Vinhomes Grand Park</h5>
                <p>Nguyen Xien Road, Long Binh, Ho Chi Minh City, Viet Nam</p>
              </span>
            </div>
            <div>
              <i className="fa fa-phone"></i>
              <span>
                <h5>+84 (909) 374 553</h5>
                <p>Monday to Friday, 8AM to 5PM</p>
              </span>
            </div>
            <div>
              <i className="fa fa-envelope-o"></i>
              <span>
                <h5>maithiphuongthao72@outlook.com.vn</h5>
                <p>Email us your query</p>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
