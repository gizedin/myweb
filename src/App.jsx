import { useEffect, useRef, useState } from 'react'
import './App.css'

/* Semua gambar dibaca dari src/assets/images. Nama file tidak peka huruf besar/kecil. */
const files = import.meta.glob('./assets/images/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}', { eager: true, import: 'default' })
const img = {}
Object.entries(files).forEach(([p, u]) => { img[p.split('/').pop().toLowerCase()] = u })
const pic = (n) => img[n.toLowerCase()]

const ABOUT = [
  'Saya memiliki ketertarikan dalam dunia teknologi informasi, khususnya pengembangan aplikasi web pada sisi backend. Saya senang mempelajari bagaimana sebuah sistem bekerja, mulai dari pengolahan data, perancangan basis data, hingga membangun logika aplikasi.',
  'Dengan pengalaman dalam mengerjakan berbagai proyek pengembangan sistem informasi, saya terbiasa mengeksplorasi kebutuhan proyek, merancang solusi, dan mengimplementasikan aplikasi menggunakan berbagai teknologi web.',
  'Saya terus berusaha meningkatkan kemampuan teknis, memperluas wawasan, dan mengikuti perkembangan teknologi agar dapat menghasilkan solusi digital yang bermanfaat.',
]

const EDU = [
  ['SMK Negeri 7 Pekanbaru', 'Jurusan', 'Rekayasa Perangkat Lunak (RPL)', 'Sekolah Menengah Kejuruan'],
  ['Universitas Riau', 'Program Studi', 'Manajemen Informatika', 'Diploma III (D3)'],
]

const SKILLS = [
  ['Web Development', 's7', [['HTML', 'html.webp'], ['CSS', 'css.webp'], ['PHP', 'php.webp'], ['JavaScript', 'js.webp']]],
  ['Framework & Library', 's5', [['Laravel', 'laravel.webp'], ['Bootstrap', 'bootstrap.webp'], ['Tailwind CSS', 'tailwind.webp'], ['React.js', 'react.webp']]],
  ['Database Management', 's4', [['MySQL', 'mysql.webp'], ['PostgreSQL', 'postgresql.webp']]],
  ['Backend as a Service (BaaS)', 's4', [['Supabase', 'supabase.webp']]],
  ['Programming', 's4', [['Java', 'java.webp']]],
]

const PROJECTS = [
  ['Sistem Informasi Inventaris', 'Sistem informasi berbasis web untuk membantu proses pengelolaan dan pencatatan data inventaris agar lebih terstruktur.', ['Laravel', 'Tailwind CSS', 'MySQL']],
  ['Sistem Informasi Galeri', 'Aplikasi berbasis web untuk mengelola dan menampilkan koleksi gambar atau dokumentasi dalam sebuah galeri digital.', ['PHP', 'CSS']],
  ['Sistem Informasi Absensi Berbasis Foto', 'Aplikasi absensi berbasis web yang memanfaatkan foto sebagai bagian dari proses pencatatan kehadiran.', ['Laravel', 'Bootstrap', 'MySQL']],
  ['Sistem Informasi E-KTP Generator', 'Aplikasi berbasis web untuk menghasilkan tampilan atau dokumen E-KTP berdasarkan data yang dimasukkan ke dalam sistem.', ['Laravel', 'Bootstrap', 'MySQL']],
  ['Sistem Informasi Surat Menyurat', 'Aplikasi pengelolaan surat yang dikembangkan sebagai proyek Praktik Kerja Lapangan (PKL) untuk membantu proses pencatatan dan pengelolaan administrasi surat.', ['Laravel', 'Bootstrap', 'MySQL']],
  ['Sistem Informasi Distribusi Barang', 'Aplikasi berbasis web untuk membantu pengelolaan data produsen, konsumen, barang, serta proses distribusi. Sistem ini dirancang untuk mempermudah pencatatan dan pemantauan aktivitas distribusi barang.', ['Laravel', 'Bootstrap', 'MySQL']],
  ['Sistem Informasi Pencatatan Keuangan', 'Aplikasi pencatatan keuangan berbasis web yang dikembangkan sebagai proyek dalam kompetisi FESTRA. Sistem ini dirancang untuk membantu proses pencatatan dan pengelolaan transaksi keuangan.', ['React.js', 'Supabase']],
]
const PSPAN = ['s6','s6','s4','s4','s4','s6','s6']

const EXP = [
  ['Pengembangan Proyek Berbasis Klien (Project-Based Development)', 's12 c-tint', [
    'Terlibat dalam pengembangan berbagai aplikasi dan sistem informasi berdasarkan kebutuhan serta permintaan klien. Beberapa proyek yang pernah dikerjakan meliputi Sistem Informasi Inventaris, Sistem Informasi Galeri, Sistem Informasi Absensi Berbasis Foto, Sistem Informasi E-KTP Generator, serta Sistem Informasi Distribusi Barang.',
    'Dalam pengerjaannya, saya terlibat dalam proses memahami kebutuhan proyek, merancang alur sistem, mengembangkan fitur, mengelola basis data, hingga mengimplementasikan aplikasi menggunakan berbagai teknologi web seperti Laravel, PHP, MySQL, Bootstrap, dan Tailwind CSS.',
    'Melalui pengalaman tersebut, saya memperoleh pemahaman lebih baik dalam menangani kebutuhan pengembangan aplikasi yang beragam, menyelesaikan permasalahan melalui pemrograman, serta membangun sistem yang fungsional dan terstruktur.']],
  ['Praktik Kerja Lapangan – Universitas Muhammadiyah Riau', 's5 c-white', [
    'Melaksanakan kegiatan Praktik Kerja Lapangan (PKL) di Universitas Muhammadiyah Riau sebagai bagian dari program pendidikan Rekayasa Perangkat Lunak. Selama kegiatan PKL, saya mengembangkan Sistem Informasi Surat Menyurat sebagai proyek yang berkaitan dengan pengelolaan administrasi surat.',
    'Pengalaman ini memberikan kesempatan untuk menerapkan pengetahuan pemrograman serta memahami proses pengembangan sistem dalam lingkungan kerja.']],
  ['Kompetisi FESTRA', 's7 c-navy', [
    'Mengembangkan Sistem Informasi Pencatatan Keuangan sebagai salah satu proyek dalam kompetisi FESTRA. Aplikasi ini dibangun menggunakan React.js dan Supabase dengan tujuan membantu proses pencatatan serta pengelolaan transaksi keuangan.',
    'Dalam kompetisi ini, proyek yang dikembangkan tidak dapat dilanjutkan ke tahap penilaian karena mengalami diskualifikasi akibat keterlambatan pengumpulan. Meskipun demikian, pengalaman ini memberikan pembelajaran berharga mengenai proses pengembangan aplikasi, penerapan teknologi, serta pentingnya manajemen waktu dan ketepatan dalam memenuhi tenggat pengumpulan proyek.']],
]

const LINKS = [
  ['LinkedIn', 'https://www.linkedin.com/in/gizedin'],
  ['GitHub', 'https://github.com/gizedin'],
  ['Instagram', 'https://www.instagram.com/gizedinea'],
]

const NAV = [['tentang', 'Tentang'], ['keahlian', 'Keahlian'], ['proyek', 'Proyek'], ['pengalaman', 'Pengalaman'], ['sertifikat', 'Sertifikat'], ['kontak', 'Kontak']]

const TECH = ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'Bootstrap', 'Tailwind CSS', 'React.js', 'MySQL', 'PostgreSQL', 'Supabase', 'Java']
const TITLE = 'Halo, saya Gizedin Al Qorni Gunawan.'.split(' ')
const EXPC = ['c-tint s12', 'c-white s6', 'c-navy s6']

function Rv({ d = 0, className = '', children }) {
  return <div className={`rv ${className}`} style={{ '--d': d }}>{children}</div>
}

function Head({ n, children }) {
  return <div className="sh rv"><span>{n}</span><h2>{children}</h2><i /></div>
}

function Count({ to }) {
  const [v, setV] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1500)
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <b ref={ref}>{v}</b>
}

function Logo({ name, file }) {
  const src = pic(file)
  return (
    <div className="logo">
      {src ? <img src={src} alt={name} loading="lazy" /> : <span className="mono-ph">{name[0]}</span>}
      <span>{name}</span>
    </div>
  )
}

export default function App() {
  const [zoom, setZoom] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    const root = document.documentElement
    const onScroll = () => root.style.setProperty('--p', root.scrollTop / Math.max(1, root.scrollHeight - root.clientHeight))
    const onMove = (e) => {
      root.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3))
      root.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3))
      const c = e.target.closest && e.target.closest('.card')
      if (c) {
        const b = c.getBoundingClientRect()
        c.style.setProperty('--mx', `${e.clientX - b.left}px`)
        c.style.setProperty('--my', `${e.clientY - b.top}px`)
      }
    }
    const onKey = (e) => e.key === 'Escape' && setZoom(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <nav className="nav" aria-label="Navigasi utama">
        {NAV.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
      </nav>

      <header className="hero" id="beranda">
        <div className="hero-bg" aria-hidden="true"><span>BACKEND</span></div>
        <div className="wrap hero-in">
          <div className="hero-text">
            <p className="pill rise" style={{ '--i': 0 }}>Backend Web Developer</p>
            <h1 aria-label="Halo, saya Gizedin Al Qorni Gunawan.">
              {TITLE.map((w, i) => <span className="w" key={i} aria-hidden="true"><span style={{ '--w': i }}>{w}</span></span>)}
            </h1>
            <p className="lead rise" style={{ '--i': 4 }}>
              Saya adalah seorang pengembang web yang berfokus pada pengembangan sisi backend, pengelolaan basis data, dan pembangunan aplikasi web. Saya memiliki ketertarikan dalam merancang sistem yang fungsional, terstruktur, dan efisien serta senang mengeksplorasi teknologi baru untuk mengembangkan solusi digital.
            </p>
            <div className="actions rise" style={{ '--i': 5 }}>
              <a className="btn btn-navy" href="#proyek">Lihat Proyek</a>
              <a className="btn btn-line" href="#kontak">Hubungi Saya</a>
            </div>
            <div className="stats rise" style={{ '--i': 6 }}>
              <div><Count to={7} /><span>Proyek</span></div>
              <div><Count to={12} /><span>Teknologi</span></div>
              <div><Count to={2} /><span>Pendidikan</span></div>
            </div>
          </div>
          <div className="photo rise" style={{ '--i': 3 }}>
            <img src={pic('profile.jpg')} alt="Foto Gizedin Al Qorni Gunawan" />
          </div>
        </div>
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="track">{[...TECH, ...TECH].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>

      <main>
        <section id="tentang" className="sec wrap">
          <Head n="01">Tentang Saya</Head>
          <div className="bento">
            <Rv className="card c-tint s7" d={1}>
              {ABOUT.map((t) => <p key={t}>{t}</p>)}
            </Rv>
            <Rv className="card c-navy s5 term" d={2}>
              <p className="tl" style={{ '--n': 0 }}><b>$</b> whoami</p>
              <p className="tl out" style={{ '--n': 1 }}>Gizedin Al Qorni Gunawan</p>
              <p className="tl" style={{ '--n': 2 }}><b>$</b> role</p>
              <p className="tl out" style={{ '--n': 3 }}>Backend Web Developer</p>
              <p className="tl" style={{ '--n': 4 }}><b>$</b> stack --backend</p>
              <p className="tl out" style={{ '--n': 5 }}>PHP, Laravel, MySQL, PostgreSQL, Supabase</p>
              <p className="tl" style={{ '--n': 6 }}><b>$</b> <span className="caret" /></p>
            </Rv>
          </div>
        </section>

        <section id="pendidikan" className="sec wrap">
          <Head n="02">Pendidikan</Head>
          <div className="bento">
            {EDU.map(([n, k, j, l], i) => (
              <Rv key={n} className={`card s6 edu ${i ? 'c-blue' : 'c-white'}`} d={i + 1}>
                <h3>{n}</h3>
                <p>{k}: {j}</p>
                <p>Jenjang: {l}</p>
              </Rv>
            ))}
          </div>
        </section>

        <section id="keahlian" className="sec skills">
          <div className="wrap">
            <Head n="03">Keahlian</Head>
            <div className="bento">
              {SKILLS.map(([t, s, items], i) => (
                <Rv key={t} className={`card c-white ${s}`} d={i}>
                  <h3>{t}</h3>
                  <div className="logos">{items.map(([n, f]) => <Logo key={n} name={n} file={f} />)}</div>
                </Rv>
              ))}
            </div>
          </div>
        </section>

        <section id="proyek" className="sec dark">
          <div className="wrap">
            <Head n="04">Proyek</Head>
            <div className="bento">
              {PROJECTS.map(([t, d, tech], i) => (
                <Rv key={t} className={`card proj ${PSPAN[i]}`} d={i % 3}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <ul className="chips">{tech.map((x) => <li key={x}>{x}</li>)}</ul>
                </Rv>
              ))}
            </div>
          </div>
        </section>

        <section id="pengalaman" className="sec wrap">
          <Head n="05">Pengalaman</Head>
          <div className="bento">
            {EXP.map(([t, , ps], i) => (
              <Rv key={t} className={`card ${EXPC[i]}`} d={i}>
                <h3>{t}</h3>
                {ps.map((p) => <p key={p}>{p}</p>)}
              </Rv>
            ))}
          </div>
        </section>

        <section id="sertifikat" className="sec wrap">
          <Head n="06">Sertifikat</Head>
          <Rv className="card c-tint s12 cert">
            <button type="button" className="cert-img" onClick={() => setZoom(true)} aria-label="Perbesar sertifikat">
              <img src={pic('SertifikatCSF.jpg')} alt="Sertifikat Computer Science Festival (CSF) UI/UX Design" loading="lazy" />
            </button>
            <div>
              <h3>Computer Science Festival (CSF)</h3>
              <p>Sertifikat Kompetisi – UI/UX Design</p>
            </div>
          </Rv>
        </section>

        <section id="kontak" className="cta">
          <div className="wrap">
            <Rv><h2>Kontak</h2></Rv>
            <Rv d={1}><p>Saya terbuka untuk berdiskusi, berkolaborasi, dan bertukar pengalaman mengenai pengembangan web serta teknologi informasi. Jangan ragu untuk menghubungi saya apabila ingin berdiskusi mengenai proyek, teknologi, maupun peluang kolaborasi.</p></Rv>
            <Rv d={2} className="actions">
              {LINKS.map(([n, u], i) => (
                <a key={n} className={`btn ${i ? 'btn-line' : 'btn-navy'}`} href={u} target="_blank" rel="noreferrer">{n}</a>
              ))}
            </Rv>
          </div>
        </section>
      </main>

      <footer className="foot">Gizedin Al Qorni Gunawan, {new Date().getFullYear()}</footer>

      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-label="Sertifikat">
          <img src={pic('SertifikatCSF.jpg')} alt="Sertifikat CSF diperbesar" />
        </div>
      )}
    </>
  )
}