import { home } from "@/assets/data/dummydata"
import Banner from "@/components/Banner"
import Expertise from "@/components/Expertise"
import ShowCase from "@/components/ShowCase"
import Testimonial from "@/components/Testimonial"
import { Title, TitleLogo, TitleSm } from "@/components/common/Title"
import { BlogCard, Brand } from "@/components/router"
import React from "react"

const Hero = () => {
  return (
    <>
      <section className='hero'>
        <div className='container'>
          <TitleLogo title='ESSE' className='logobg' />
          <h1 className='hero-title'>DISINI KAMI MEMBANGUN PENGALAMAN DIGITAL</h1>

          <div className='sub-heading'>
            <TitleSm title='WEBSITES' /> <span>.</span>
            <TitleSm title='BRANDING' /> <span>.</span>
            <TitleSm title='DIGITAL MARKETING' />
          </div>
        </div>
      </section>
      <section className='hero-sec'>
        <div className='container'>
          <div className='heading-title'>
            <Title title='Agensi digital terakhir yang akan Anda butuhkan' />
            <p>
            "Kami adalah mitra digital yang siap menjadi solusi akhir bagi kebutuhan teknologi dan kreativitas Anda. Dengan layanan yang komprehensif, mulai dari pengembangan aplikasi, desain antarmuka, strategi pemasaran digital, hingga optimalisasi produk, kami memastikan setiap aspek perjalanan digital Anda ditangani secara profesional dan holistik. Fokus kami adalah menciptakan hasil yang tak hanya memukau, tetapi juga membawa dampak nyata bagi pertumbuhan bisnis Anda. Bersama kami, Anda tidak lagi memerlukan pencarian lebih jauh—kami adalah agensi digital terakhir yang akan Anda butuhkan."
            </p>
          </div>
          <div className='hero-content grid-4'>
            {home.map((item, i) => (
              <div className='box' key={i}>
                <span className='green'>{item.icon}</span> <br />
                <br />
                <h3>{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Expertise />
      <Banner />
      <Testimonial />
      <ShowCase />
      <Brand />

      <div className='text-center'>
        <Title title='Latest news & articles' />
      </div>
      <BlogCard />
    </>
  )
}

export default Hero
