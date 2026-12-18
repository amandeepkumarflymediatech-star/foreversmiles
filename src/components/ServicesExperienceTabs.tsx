"use client";

import Link from "next/link";
import React, { useState } from "react";

export function ServicesExperienceTabs() {
  const [activeTab, setActiveTab] = useState<"adults" | "kids">("adults");

  return (
    <section className="services-experience" id="services-experience">
      <div className="container">
        <h2 className="heading">Transforming Smiles with Expert Dental Care</h2>
        <div
          className="services-experience-switch"
          role="tablist"
          aria-label="Service category"
        >
          <button
            className={`services-switch-btn${
              activeTab === "kids" ? " services-switch-btn-active" : ""
            }`}
            type="button"
            aria-selected={activeTab === "kids"}
            onClick={() => setActiveTab("kids")}
          >
            For Kids
          </button>
          <button
            className={`services-switch-btn${
              activeTab === "adults" ? " services-switch-btn-active" : ""
            }`}
            type="button"
            aria-selected={activeTab === "adults"}
            onClick={() => setActiveTab("adults")}
          >
            For Adults
          </button>
        </div>

        <div
          className={`services-experience-grid${
            activeTab === "adults" ? " services-experience-grid-active" : ""
          }`}
          data-services-panel="adults"
        >
          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service1.png"
                alt="Dental aligners treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon1.png"
                  alt="Dental aligners icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                Dental Aligners (Invisalign)
              </h3>
              <p className="services-experience-card-text">
                Clean, removable, and comfortable, the Dental aligners offer a
                practical solution that removes the struggle with gaps between
                teeth. Be it crowding, bite issues, or Invisaligners, fix all
                that for you. With easier cleaning, fewer dental visits, and no
                added food restrictions, aligners offer faster results than
                traditional braces.
              </p>
              <Link
                href="/dental-aligners-invisalign"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service2.png"
                alt="Smile makeover treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon2.png"
                  alt="Smile makeover icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">Smile Makeover</h3>
              <p className="services-experience-card-text">
                Improves Smile with:
              </p>
              <ul className="services-experience-points">
                <li>
                  <strong>Teeth Whitening</strong> – An advanced treatment that
                  helps brighten your teeth by removing stains and
                  discolouration. <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Tooth Jewellery</strong> – A stylish cosmetic dental
                  treatment that adds a small decorative jewel to your tooth. It
                  is a painless and non-invasive procedure that enhances the
                  smile and gives a natural look.{" "}
                  <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Veneers</strong> – Custom-made, thin shells placed on
                  the front surface to improve their appearance. Veneers help
                  correct issues like discolouration, uneven shape, and gaps.{" "}
                  <i className="fas fa-arrow-right" />
                </li>
              </ul>
              <Link href="/smile-makeover" className="services-experience-btn">
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service3.png"
                alt="Laser dentistry treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon3.png"
                  alt="Laser dentistry icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">Laser Dentistry</h3>
              <p className="services-experience-card-text">
                It is a modern, painless treatment for various dental
                conditions, such as cavity removal and gum disease. Its benefits
                include precision targeting, minimally invasive procedures,
                safety and hygiene, faster healing, less bleeding, and a
                stress-free procedure.
              </p>
              <Link href="/laser-dentistry" className="services-experience-btn">
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service4.png"
                alt="Dental implants treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon4.png"
                  alt="Dental implants icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">Dental Implants</h3>
              <p className="services-experience-card-text">
                A modern treatment for tooth replacement, it is designed to
                restore missing teeth, providing a close replica of natural
                teeth and their function. Considered as a gold standard for
                replacing missing teeth, Dental Implants key aspects include:
              </p>
              <ul className="services-experience-points">
                <li>
                  <strong>Implant Fixture</strong> – A small post surgically
                  fixed in the jawbone. <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Abutment</strong> – A connector between the dental
                  crown and implant fixture.{" "}
                  <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Dental Crown</strong> – Tooth-like portion to match
                  natural teeth. <i className="fas fa-arrow-right" />
                </li>
              </ul>
              <Link href="/dental-implants" className="services-experience-btn">
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service5.png"
                alt="Root canal treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon5.png"
                  alt="Root canal icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                Root Canal Treatment
              </h3>
              <p className="services-experience-card-text">
                Dentists perform this treatment to treat an infected or inflamed
                tooth while saving the natural one. They remove the damaged pulp
                inside the tooth and carefully clean and disinfect the inner
                canals. The canals are then filled and sealed to prevent further
                infection. Finally, the tooth is restored with a filling or
                crown to regain strength and function. This procedure also helps
                relieve pain and allows you to chew comfortably again.
              </p>
              <Link
                href="/root-canal-treatment"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service6.png"
                alt="Dentures treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon6.png"
                  alt="Dentures icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">Dentures / RPDs</h3>
              <p className="services-experience-card-text">
                Custom-made, removable metal or acrylic framework, plastic, or
                porcelain teeth, used to replace missing teeth and restore your
                smile. They help to improve chewing, speaking, and overall oral
                movement. RPDs are designed for people who still have some
                natural teeth left. Overall, dentures give a natural appearance
                that supports both facial structure and improves confidence.
              </p>
              <Link href="/dentures-rpds" className="services-experience-btn">
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service8.png"
                alt="General dentistry treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon8.png"
                  alt="General dentistry icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                General Dentistry
              </h3>
              <p className="services-experience-card-text">
                Comprehensive care for your everyday dental needs:
              </p>
              <ul className="services-experience-points">
                <li>
                  <strong>Crowns &amp; Bridges</strong> – Dental restorations
                  used to repair damaged teeth or replace missing teeth.{" "}
                  <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Gum Treatment</strong> – A procedure that treats gum
                  infections and inflammation for healthy gums and overall oral
                  health. <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Dental Fillings</strong> – Performed to restore teeth
                  damaged by cavities by filling the affected area and
                  preventing further decay. <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Wisdom Tooth Removal</strong> – Surgical procedure to
                  remove impacted or problematic wisdom teeth to prevent pain,
                  infection, or crowding. <i className="fas fa-arrow-right" />
                </li>
                <li>
                  <strong>Scaling &amp; Polishing</strong> – A professional
                  cleaning procedure that removes plaque, tartar, and stains to
                  keep teeth clean and gums healthy.{" "}
                  <i className="fas fa-arrow-right" />
                </li>
              </ul>
              <Link
                href="/general-dentistry"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service7.png"
                alt="Full mouth rehabilitation treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon7.png"
                  alt="Full mouth rehabilitation icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                Full Mouth Rehabilitation
              </h3>
              <p className="services-experience-card-text">
                A comprehensive dental treatment that restores the health,
                function, and appearance of your entire mouth. It involves a
                combination of procedures such as crowns, bridges, veneers,
                implants, or gum treatments. It improves bite alignment, chewing
                ability, and overall oral health.
              </p>
              <Link
                href="/full-mouth-rehabilitation"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service9.png"
                alt="TMJ and headache treatment"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon9.png"
                  alt="TMJ treatment icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                TMJ And Headache Treatment
              </h3>
              <p className="services-experience-card-text">
                TMJ problems can cause jaw pain, headaches, snoring, and
                difficulty chewing or speaking. These symptoms can also include
                ringing in the ears, neck pain, teeth grinding, and facial
                tightness. We offer specialized TMJ treatment to reduce pain and
                discomfort. Our goal is to provide lasting relief and improve
                your overall jaw function and comfort.
              </p>
              <Link
                href="/tmj-and-headache-treatment"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>
        </div>

        <div
          className={`services-experience-grid${
            activeTab === "kids" ? " services-experience-grid-active" : ""
          }`}
          data-services-panel="kids"
        >
          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service1-kids.png"
                alt="Preventive dentistry for kids"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon8.png"
                  alt="Preventive dentistry icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                Preventive Dentistry
              </h3>
              <p className="services-experience-card-text">
                Preventive dental care helps protect children&apos;s teeth from
                cavities and other dental problems. Regular check-ups and early
                care support healthy teeth and gums as kids grow.
              </p>
              <Link
                href="/preventive-dentistry"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service2-kids.png"
                alt="Fluoride application for children"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon1.png"
                  alt="Fluoride application icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                Fluoride Application
              </h3>
              <p className="services-experience-card-text">
                It is a fast, effective, and painless treatment that helps
                strengthen tooth enamel and reduce the risk of cavities and
                decay by 25% to 40%. It is a quick and safe procedure that helps
                keep children&apos;s teeth strong.
              </p>
              <Link
                href="/fluoride-application"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service3-kids.png"
                alt="Pit and fissure sealants"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon2.png"
                  alt="Pit and fissure sealants icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                Pit &amp; Fissure Sealants
              </h3>
              <p className="services-experience-card-text">
                Sealants are a protective coating applied to the grooves of back
                teeth. Highly effective for children and teenagers, they help
                prevent food and bacteria from causing tooth decay.
              </p>
              <Link
                href="/pit-and-fissure-sealants"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service5.png"
                alt="Root canal treatment for children"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon5.png"
                  alt="Root canal treatment icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">
                Root Canal Treatment
              </h3>
              <p className="services-experience-card-text">
                Root canal treatment (pulpectomy) for kids is recommended to save
                severely decayed or infected baby teeth and prevent early tooth
                loss. The procedure removes the infected pulp, cleans and
                disinfects the canals, and seals the tooth. It also helps
                maintain space for permanent teeth to grow properly. The
                treatment is safe and usually completed in 1 to 2 visits.
              </p>
              <Link
                href="/kids-root-canal-treatment"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>

          <article className="services-experience-card">
            <div className="services-experience-image-wrap">
              <img
                src="/assets/images/services/service3.png"
                alt="Dental aligners for kids"
                className="services-experience-image"
              />
            </div>
            <div className="services-experience-content">
              <div className="services-experience-icon-wrap">
                <img
                  src="/assets/images/services/serviceicon3.png"
                  alt="Dental aligners icon"
                  className="services-experience-icon"
                />
              </div>
              <h3 className="services-experience-card-title">Dental Aligners</h3>
              <p className="services-experience-card-text">
                Kids&apos; teeth aligners are custom-made and nearly invisible,
                designed to gently straighten teeth and correct bite issues.
                They are comfortable and suitable for kids and teenagers,
                helping guide teeth into the right position. These removable
                aligners gradually improve alignment and support a healthier,
                more confident smile as the child grows.
              </p>
              <Link
                href="/kids-dental-aligners"
                className="services-experience-btn"
              >
                View More
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
