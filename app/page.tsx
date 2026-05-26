import Image from "next/image";

const services = [
  {
    title: "基础洗护",
    description: "包含梳毛、洗澡、吹干、耳道清洁、指甲修剪和足底毛整理。",
    price: "¥98 起",
    meta: "约 60-90 分钟",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
    alt: "宠物基础洗护"
  },
  {
    title: "造型修剪",
    description: "根据毛发状态和季节需求修剪造型，兼顾清爽、可爱和易打理。",
    price: "¥168 起",
    meta: "约 90-150 分钟",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
    alt: "宠物造型修剪"
  },
  {
    title: "皮毛护理",
    description: "针对打结、掉毛、干燥和异味问题，提供深层清洁与养护方案。",
    price: "¥138 起",
    meta: "适合换毛季",
    image:
      "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=80",
    alt: "宠物皮毛护理"
  }
];

const features = [
  {
    index: "01",
    title: "独立护理空间",
    description: "减少陌生环境刺激，避免宠物互相干扰，护理过程更稳定。"
  },
  {
    index: "02",
    title: "温和洗护产品",
    description: "使用宠物专用低刺激洗护用品，按毛发和皮肤状态选择产品。"
  },
  {
    index: "03",
    title: "护理后反馈",
    description: "洗护完成后同步毛发、皮肤、耳朵和指甲情况，方便日常照看。"
  }
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <nav className="nav" aria-label="主导航">
          <a className="logo" href="#home">
            <span className="logo-mark">爪</span>
            暖爪宠物洗护
          </a>
          <div className="nav-links">
            <a href="#services">服务项目</a>
            <a href="#why">护理优势</a>
            <a href="#booking">预约到店</a>
          </div>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-inner">
            <span className="eyebrow">宠物洗护 · 修剪 · 护理</span>
            <h1>让每一次洗护，都温柔又安心</h1>
            <p>
              一对一服务、低刺激洗护用品、透明护理流程。为猫咪和狗狗提供干净、舒适、少压力的到店体验。
            </p>
            <div className="hero-actions">
              <a className="btn" href="#booking">
                立即预约
              </a>
              <a className="btn secondary" href="#services">
                查看服务
              </a>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>洗护服务</h2>
              <p>
                从日常清洁到精致造型，按照宠物体型、毛量和皮肤状态制定合适方案。
              </p>
            </div>
            <div className="services">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <Image
                    className="service-img"
                    src={service.image}
                    alt={service.alt}
                    width={900}
                    height={600}
                    sizes="(max-width: 860px) 100vw, 33vw"
                  />
                  <div className="card-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="price">
                      {service.price}
                      <span>{service.meta}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why" id="why">
          <div className="wrap why-grid">
            <div className="why-photo" role="img" aria-label="宠物洗护师为狗狗护理" />
            <div>
              <div className="section-head">
                <h2>为什么选择我们</h2>
              </div>
              <div className="features">
                {features.map((feature) => (
                  <div className="feature" key={feature.index}>
                    <div className="feature-icon">{feature.index}</div>
                    <div>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="wrap booking-box">
            <aside className="info-panel">
              <h2>预约到店</h2>
              <p>填写信息后，我们会尽快与你确认时间。也可以直接电话预约。</p>
              <div className="info-list">
                <div>营业时间：周一至周日 10:00-20:00</div>
                <div>门店地址：城市中心宠物友好街区 18 号</div>
                <div>预约电话：400-888-6620</div>
              </div>
            </aside>
            <form>
              <label>
                你的姓名
                <input type="text" placeholder="请输入姓名" />
              </label>
              <label>
                联系电话
                <input type="tel" placeholder="请输入手机号" />
              </label>
              <label>
                宠物类型
                <select defaultValue="狗狗">
                  <option>狗狗</option>
                  <option>猫咪</option>
                  <option>其他小宠</option>
                </select>
              </label>
              <label>
                服务项目
                <select defaultValue="基础洗护">
                  <option>基础洗护</option>
                  <option>造型修剪</option>
                  <option>皮毛护理</option>
                </select>
              </label>
              <label className="full">
                备注
                <textarea placeholder="例如宠物体型、毛发情况、期望到店时间" />
              </label>
              <button className="btn full" type="button">
                提交预约
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 暖爪宠物洗护店</span>
          <span>干净、耐心、让宠物安心</span>
        </div>
      </footer>
    </>
  );
}
