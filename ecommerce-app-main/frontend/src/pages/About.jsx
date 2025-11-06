import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>
    
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'About'} text2={'Us'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Welcome to Aura, your one-stop destination for trendy, high-quality fashion for men, women, and kids. At Aura, we believe fashion is more than just clothing—it's a statement of confidence, individuality, and lifestyle.</p>
          <p>Founded with the vision of making fashion accessible to everyone, Aura brings together a curated selection of stylish wear—from everyday basics to occasion-ready outfits. Our mission is to offer customers an effortless and enjoyable shopping experience, from browsing to checkout and beyond.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>At Aura, our mission is to redefine the way people experience fashion by delivering high-quality, affordable, and stylish clothing that empowers individuals to express their unique personalities. We aim to make online shopping seamless, enjoyable, and accessible for everyone—regardless of age, gender, or location.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>At Aura, quality is not just a feature — it's our foundation. Every product in our collection undergoes a thorough selection and inspection process to ensure it meets high standards for fabric, durability, and craftsmanship. From material sourcing to final packaging, we focus on delivering items that are:

            Long-lasting

            Comfortably stylish

            Crafted with attention to detail

            We stand behind the excellence of our products so you can shop with confidence.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convinience:</b>
          <p className='text-gray-600'>Your time and comfort matter. That’s why we’ve designed Aura to make your shopping experience as smooth as possible. Whether you're browsing from home or checking out on the go, we offer:

          Intuitive website and mobile-friendly design

          Fast, secure, and multiple payment options

          Reliable delivery services

          Hassle-free returns and easy exchanges

          From discovery to doorstep, Aura brings fashion to you—effortlessly.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service :</b>
          <p className='text-gray-600'>At Aura, customer satisfaction is at the heart of everything we do. Our support team is dedicated to providing prompt, friendly, and effective assistance—whether you have a query, need help with an order, or want styling advice.

            What cl we offer:

            Quick response time

            Easy order tracking and updates

            Seamless returns and issue resolution

            Personalized support through chat, email, or phone

            We don’t just sell products — we build lasting relationships with every customer we serve.</p>
        </div>
      </div>

      <NewsLetterBox />

    </div>
  )
}

export default About
