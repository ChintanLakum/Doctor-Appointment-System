  import React from 'react'
  import assets from '../assets/assets'

  const Footer = () => {
    return (
      <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
          {/** Left Section */}
          <div className='w-24'>
              <img src={assets.logo} alt="" />
              <p>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum has benn the industry's standard dummy text ever since the 1500s,when an unknown printer took a galley of type and scambled it to make a type speci
              </p>
          </div>
          {/** center Section */}
          <div>
              <p>COMPANY</p> 
              <ul>
                  <li>HOME</li>
                  <li>ABOUT US</li>
                  <li>CONTACT US</li>
                  <li>PRIVACY POLICY</li>
              </ul>
              
          </div>
          {/** right Section */}
          <div>
              <p>GET IN TOUCH</p> 
              <ul>
                  <li>+91 900-456-7777</li>
                  <li>info@appointment.com</li>
              </ul>
              
          </div>
        </div>
          <div>
              <hr />
              <p>Copyright 2025@ Name - All Right Reserved</p>
          </div>
      </div>
    )
  }

  export default Footer
