import React from "react"
import { Title } from "./common/Title"
import { expertise } from "@/assets/data/dummydata"
import { Card } from "./common/Card"

const Expertise = () => {
  return (
    <>
      <section className='expertise'>
        <div className='container'>
          <div className='heading-title'>
            <Title title='Our expertise' />
            <p>Keahlian Kami** Kami menggabungkan kreativitas, teknologi, dan strategi untuk memberikan solusi terbaik bagi kebutuhan digital Anda. Berikut adalah keahlian utama kami: - **Pengembangan Produk Digital Merancang dan mengembangkan aplikasi, situs web, dan perangkat lunak cerdas yang disesuaikan dengan kebutuhan bisnis Anda.</p>
          </div>
          <div className='hero-content grid-4'>
            {expertise.map((item) => (
              <Card data={item} key={item.id} caption='learn more' />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Expertise
