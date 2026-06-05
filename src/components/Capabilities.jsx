import React, { useState } from 'react';
import { Database, UserCheck, ClipboardCheck, Truck } from 'lucide-react';

export default function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0);

  const capabilityList = [
    {
      id: 'backend',
      title: 'Backend automation',
      text: 'Mandatory Inspections, safety awareness campaign, and tracking run on their own. No manual entry. No forgotten steps. Domestic refill sales growth.',
      icon: <Database size={24} style={{ color: '#099a2d' }} />,
    },
    {
      id: 'sales',
      title: 'Sales and support',
      text: 'Sales flow, customer engagement, and CRM work as one system. Every customer tracked. Every opportunity captured.',
      icon: <UserCheck size={24} style={{ color: '#099a2d' }} />,
    },
    {
      id: 'inspections',
      title: 'Mandatory Inspections',
      text: 'Compliance becomes effortless. Every home tracked. Every detail stored. Every risk flagged before it becomes a problem.',
      icon: <ClipboardCheck size={24} style={{ color: '#099a2d' }} />,
    },
    {
      id: 'delivery',
      title: 'Delivery and tracking',
      text: 'End-to-end visibility from warehouse to doorstep. Know where every cylinder and allied products. Know when it arrives.',
      icon: <Truck size={24} style={{ color: '#099a2d' }} />,
    },
  ];

  const handleCardClick = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % capabilityList.length);
  };

  const activeCap = capabilityList[activeIndex];
  const animationClass = activeIndex === 1 ? 'animate-bottom-to-top' : '';

  return (
    <section className="capabilities-section" id="service">
      <div className="container grid capabilities-grid">
        {/* Left column: Headings */}
        <div className="capabilities-left">
          <span className="capabilities-tag">Capabilities</span>
          <h2 className="capabilities-title">What we do for your business</h2>
          <p className="capabilities-description">
            Core systems working together to transform your distributorship from chaos into clarity.
          </p>
        </div>

        {/* Right column: Active capability card */}
        <div className="capabilities-right">
          <div 
            className={`capability-card active-card ${animationClass}`} 
            onClick={handleCardClick}
            key={activeCap.id}
          >
            <div className="capability-icon-container">
              {activeCap.icon}
            </div>
            <div>
              <h3 className="capability-card-title">{activeCap.title}</h3>
              <p className="capability-card-text" style={{ marginTop: '12px' }}>
                {activeCap.text}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}


