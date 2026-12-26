import React from 'react';
import { SERVICES_DATA } from '../generated-site-content';

const Services: React.FC = () => (
  <section id="services" className="band">
    <div className="wrap">
      <h2 className="section-title mb-10">What you can hire me for</h2>
      <div className="grid gap-x-12 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES_DATA.map((service) => (
          <div key={service.title} className="border-t-4 border-ink pt-4">
            <h3 className="mb-2 font-display text-[25px] font-extrabold leading-[1.15]">{service.title}</h3>
            <p className="mb-3">{service.description}</p>
            {service.doneFor ? (
              <p className="font-medium text-suit">Done for {service.doneFor}</p>
            ) : (
              <a href="#book" className="font-bold text-suit underline underline-offset-4 hover:text-ink">
                Ask about it
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
