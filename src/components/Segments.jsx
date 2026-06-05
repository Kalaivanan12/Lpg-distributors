import React, { useState } from 'react';
import { 
  Factory, 
  CornerDownRight, 
  Lightbulb, 
  Megaphone, 
  FlaskConical, 
  Flame, 
  Compass, 
  ShieldAlert, 
  Snowflake 
} from 'lucide-react';

export default function Segments() {
  const [activeSegment, setActiveSegment] = useState(0);

  const segmentList = [
    {
      id: "refining",
      title: "Refining",
      icon: <Factory size={32} />,
      image: "/refining.png",
      description: 'High-efficiency processing of petroleum resources, converting crude inputs into clean fuel and liquefied petroleum gas (LPG) to power industrial and domestic needs.'
    },
    {
      id: "pipelines",
      title: "Pipelines",
      icon: <CornerDownRight size={32} />,
      image: "/pipelines.png",
      description: 'Managing vast and secure pipeline networks that transport vital gas and oil resources over thousands of kilometers safely and reliably.'
    },
    {
      id: "rd",
      title: "Research & Development",
      icon: <Lightbulb size={32} />,
      image: "/rd.jpg",
      description: 'Pioneering cutting-edge research in clean energy solutions, alternative fuels, and advanced technological upgrades for LPG distribution safety and optimization.'
    },
    {
      id: "marketing",
      title: "Marketing",
      icon: <Megaphone size={32} />,
      image: "/marketing.avif",
      description: 'Deploying strategic distribution and marketing campaigns to supply domestic, commercial, and industrial markets with reliable energy services.'
    },
    {
      id: 'petrochemicals',
      title: 'Petrochemicals',
      icon: <FlaskConical size={32} />,
      image: "/petrochemicals.avif",
      description: 'Converting hydrocarbon feeds into chemical blocks like polymers and synthetic rubber for various infrastructural and consumer goods industries.'
    },
    {
      id: "naturalgas",
      title: "Natural Gas",
      icon: <Flame size={32} />,
      image: "/naturalgas.jpg",
      description: 'Distributing clean-burning, eco-friendly natural gas for household cooking, electricity generation, and heavy industrial operations.'
    },
    {
      id: 'ep',
      title: 'E&P',
      icon: <Compass size={32} />,
      image: '/ep.jpg',
      description: 'Exploration and production activities searching for oil and natural gas reservoirs and executing deep extraction projects with high-tech equipment.'
    },
    {
      id: "explosives",
      title: "Explosives",
      icon: <ShieldAlert size={32} />,
      image: "/explosives.avif",
      description: 'Manufacturing specialized industrial blasting agents and detonation accessories for massive infrastructure, mining, and excavation developments.'
    },
    {
      id: "cryogenics",
      title: "Cryogenics",
      icon: <Snowflake size={32} />,
      image: "/cryogenics.avif",
      description: 'Handling liquefied gases at extreme, ultra-low cryogenic temperatures, offering specialized transport, storage, and gasification systems.'
    }
  ];

  const active = segmentList[activeSegment];

  return (
    <section className="segments-section" id="segments">
      <div className="container">
        <div className="segments-header text-center">
          <span className="segments-tag">Our Segments</span>
          <h2 className="segments-title">Powering India's energy landscape</h2>
          <p className="segments-description">
            Explore our diverse business sectors working together to build a robust energy network.
          </p>
        </div>

        <div className="segments-grid">
          {/* Left Side: 3x3 Grid of Tiles */}
          <div className="segments-tiles">
            {segmentList.map((seg, index) => (
              <button
                key={seg.id}
                className={`segment-tile ${index === activeSegment ? 'active' : ''}`}
                onClick={() => setActiveSegment(index)}
              >
                <div className="tile-icon-wrapper">
                  {seg.icon}
                </div>
                <span className="tile-title">{seg.title}</span>
              </button>
            ))}
          </div>

          {/* Right Side: Showcase Image & Details */}
          <div className="segments-showcase">
            <div className="showcase-image-container" key={active.id}>
              <img src={active.image} alt={active.title} className="showcase-img" />
              <div className="showcase-overlay">
                <div className="showcase-content">
                  <h3 className="showcase-title">{active.title}</h3>
                  <p className="showcase-text">{active.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
