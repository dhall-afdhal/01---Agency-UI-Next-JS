import Banner from "@/components/Banner"
import Brand from "@/components/Brand"
import Testimonial from "@/components/Testimonial"
import { Title, TitleSm } from "@/components/common/Title"

const Agency = () => {
  return (
    <>
      <section className='agency bg-top'>
        <div className='container'>
          <div className='heading-title'>
            <TitleSm title='ABOUT AGENCY' /> <br />
            <br />
            <Title title='Agency digital terakhir yang akan Anda butuhkan!' className='title-bg' />
          </div>

          <div className='content flex1'>
            <div className='left w-60 py'>
              <TitleSm title='Mengubah ide bisnis Anda menjadi produk digital cerdas sejak 2025' />
              <p className='desc-p'>

"Sejak tahun 2018, kami telah membantu mewujudkan ide bisnis Anda menjadi produk digital cerdas yang inovatif, relevan, dan siap bersaing di pasar modern. Dengan pengalaman lebih dari dua dekade, kami memadukan teknologi mutakhir, strategi kreatif, dan pendekatan yang berfokus pada kebutuhan pelanggan untuk menciptakan solusi digital yang unik dan berkualitas tinggi. Kami hadir untuk mendampingi perjalanan Anda dari konsep awal hingga implementasi, memastikan setiap langkah dioptimalkan untuk hasil yang maksimal.
Jika Anda ingin menyesuaikan lebih spesifik pada bidang tertentu, silakan beri tahu saya! 😊</p>
              <div className='grid-3'>
                <div className='box'>
                  <h1 className='indigo'>10+</h1>
                  <h3>Years of experience</h3>
                </div>
                <div className='box'>
                  <h1 className='indigo'>50+</h1>
                  <h3>Successful cases</h3>
                </div>
                <div className='box'>
                  <h1 className='indigo'>12+</h1>
                  <h3>Industry awards</h3>
                </div>
              </div>
            </div>
            <div className='right w-40 ml'>
              <img src='/images/s1.jpg' alt='Img' className='round' width='100%' height='100%' />
            </div>
          </div>

          <div className='content flex'>
            <div className='left w-40 py'>
              <img src='/images/s4.jpg' alt='Img' className='round' width='100%' height='100%' />
            </div>
            <div className='right w-60 ml'>
              <TitleSm title='Our mission' />
              <br />
              <p className='misson-p'>
              Misi kami adalah mentransformasi ide-ide bisnis menjadi solusi digital yang cerdas dan memberikan nilai tambah bagi pelanggan. Kami berkomitmen untuk menyediakan layanan berbasis teknologi mutakhir, menciptakan produk yang inovatif, efisien, dan relevan di pasar yang terus berkembang. Dengan pendekatan yang berfokus pada kebutuhan pelanggan, kami memastikan setiap solusi dirancang untuk meningkatkan daya saing dan keberlanjutan bisnis Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Brand />
      <Testimonial />
      <Banner />
      <br />
      <br />
      <br />
      <br />
    </>
  )
}

export default Agency
