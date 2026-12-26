import React from 'react';
import { LangProps, localize, TEXT } from '../i18n';
import { SERVICES_DATA } from '../generated-site-content';

const Services: React.FC<LangProps> = ({ lang }) => {
  const t = TEXT[lang].services;
  const services = SERVICES_DATA.map((service) => localize(service, lang));

  return (
    <section id="services" className="band">
      <div className="wrap">
        <h2 className="section-title mb-10">{t.title}</h2>
        <div className="grid gap-x-12 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="border-t-4 border-ink pt-4">
              <h3 className="mb-2 font-display text-[25px] font-extrabold leading-[1.15]">{service.title}</h3>
              <p className="mb-3">{service.description}</p>
              {service.doneFor ? (
                <p className="font-medium text-suit">{t.doneFor} {service.doneFor}</p>
              ) : (
                <a href="#call" className="font-bold text-suit underline underline-offset-4 hover:text-ink">
                  {t.ask}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
