function Contact() {
  return (
    <>
      {/* ---------- Contact Us ---------- */}
      <section className="mx-auto w-[80%] py-[80px]">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17021.276228446237!2d106.82762665422128!3d10.844396528934974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317520c0fc8a391d%3A0xfdf215123377cc02!2sVinhomes%20Grand%20Park%2C%20Long%20Binh%2C%20Ho%20Chi%20Minh%2C%20Vietnam!5e1!3m2!1sen!2sus!4v1786111026953!5m2!1sen!2sus" width="600" height="450" className="w-full border-0" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" title="Office Location Map"></iframe>
      </section>

      <section className="mx-auto w-[80%]">
        <div className="mt-[5%] flex flex-col justify-between md:flex-row">
          <div className="mb-[30px] basis-[48%]">
            <div className="mb-[40px] flex items-center">
              <i className="fa fa-home m-[10px] mr-[30px] text-[28px]! text-[#f44336]"></i>
              <span>
                <h5 className="mb-[5px] text-[20px] font-normal text-[#555]">S503.1415 Building, Vinhomes Grand Park</h5>
                <p className="p-0 text-[14px] leading-[22px] font-light text-[#777]">Nguyen Xien Road, Long Binh, Ho Chi Minh City, Viet Nam</p>
              </span>
            </div>
            <div className="mb-[40px] flex items-center">
              <i className="fa fa-phone m-[10px] mr-[30px] text-[28px]! text-[#f44336]"></i>
              <span>
                <h5 className="mb-[5px] text-[20px] font-normal text-[#555]">+84 (909) 374 553</h5>
                <p className="p-0 text-[14px] leading-[22px] font-light text-[#777]">Monday to Friday, 8AM to 5PM</p>
              </span>
            </div>
            <div className="mb-[40px] flex items-center">
              <i className="fa fa-envelope-o m-[10px] mr-[30px] text-[28px]! text-[#f44336]"></i>
              <span>
                <h5 className="mb-[5px] text-[20px] font-normal text-[#555]">maithiphuongthao72@outlook.com.vn</h5>
                <p className="p-0 text-[14px] leading-[22px] font-light text-[#777]">Email us your query</p>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
