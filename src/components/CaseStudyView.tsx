import { imgMuthootMockup, imgCleanEarthMockup, imgHeroBg } from '../assets';
import { ArrowLeftIcon } from './Icons';

interface CaseStudyViewProps {
  projectId: 'muthoot' | 'clean-earth';
  onBack: () => void;
}

export function CaseStudyView({ projectId, onBack }: CaseStudyViewProps) {
  if (projectId === 'muthoot') {
    return (
      <article className="case-study-page">
        <section className="case-hero">
          <img alt="" src={imgHeroBg} className="case-hero-bg" />
          <div className="case-hero-inner">
            <div className="case-hero-left">
              <button type="button" className="case-back-btn" onClick={onBack}>
                <ArrowLeftIcon className="inline-arrow-svg" />
                <span>Back to Portfolio</span>
              </button>
              <h1 className="case-hero-title">
                Banking - Muthoot Finance Customer Loan Management
              </h1>
              <p className="case-hero-desc">
                Revamped Muthoot Finance’s digital experience by enhancing usability, optimizing
                user journeys, simplifying interactions, improving accessibility, refining visual
                hierarchy, and creating intuitive, user-centric design solutions.
              </p>
              <div className="case-tags-row">
                <span className="case-tag">B2B Product</span>
                <span className="case-tag">UX Research</span>
                <span className="case-tag">UI Design &amp; Prototyping</span>
              </div>
            </div>
            <div className="case-hero-right">
              <img
                alt="Muthoot Finance Mockup"
                src={imgMuthootMockup}
                className="case-hero-mockup"
              />
            </div>
          </div>
        </section>

        <section className="case-body-card">
          <div className="case-block">
            <h2 className="case-section-title">Overview</h2>
            <p className="case-body-text">
              The UX redesign project aimed to enhance the usability, accessibility, and overall
              user experience of Muthoot Finance. Through a comprehensive review of user feedback,
              usability testing, and analysis of user behavior, several key areas for improvement
              were identified. The redesign focused on optimizing the user flow, simplifying
              complex interactions, and improving visual clarity to ensure a seamless and intuitive
              experience for users.
            </p>
          </div>

          <div className="case-block">
            <h2 className="case-section-title">Goals</h2>
            <div className="case-subsection">
              <h3 className="case-sub-title">Enhanced Visual Hierarchy :-</h3>
              <p className="case-body-text">
                Introduced a new design system consistent visual hierarchy throughout the web
                application to guide users&apos; attention and prioritize important information.
                Utilized colour, typography, and spacing in the design.
              </p>
            </div>
            <div className="case-subsection">
              <h3 className="case-sub-title">Improved User Experience :-</h3>
              <p className="case-body-text">
                To improve the user experience for Branch User &amp; Branch Manager, our team
                redesigned the whole method and concepts of adding new Gold loans, Customer
                details, invoice, Loan Renewal, Loan Closure, reports, etc.
              </p>
            </div>
            <div className="case-subsection">
              <h3 className="case-sub-title">Optimized Form Design :-</h3>
              <p className="case-body-text">
                Reworked form layouts and input fields to minimize friction and errors during data
                entry. Implemented inline validation and contextual error messages to provide
                real-time feedback and guidance to users.
              </p>
            </div>
          </div>

          <div className="case-block">
            <h2 className="case-section-title">UX Case Studies</h2>
            <div className="case-pill-list">
              <span>User Persona</span>
              <span>Customer Journey Mapping</span>
              <span>Information Architecture</span>
              <span>Sketching &amp; Paper Wireframes</span>
              <span>Heuristic Evaluation</span>
            </div>
          </div>

          <div className="case-block">
            <h2 className="case-section-title">Impacts and Results</h2>
            <p className="case-body-text">
              The UX redesign has resulted in tangible improvements in user satisfaction,
              engagement, and task completion rates. User feedback following the redesign has been
              overwhelmingly positive, with users praising the enhanced usability and
              intuitiveness of the application. Key performance metrics, such as user retention and
              conversion rates, have also shown significant improvement since the launch of the
              redesigned screens.
            </p>
          </div>

          <div className="case-block">
            <h2 className="case-section-title">Sample UI Screens</h2>
            <div className="case-screens-grid">
              <div className="case-screen-card">
                <h3 className="case-sub-title">Gold Loan Dashboard &amp; Customer Queue</h3>
                <p className="case-body-text">
                  Branch workspace featuring search by GL number or customer name, mobile lookup,
                  Followup today filter (99+), and quick actions for customer accounts (Rajesh
                  Kumar, Jaseela Ahamed, John Joseph, Abbas Javed, Ramakrishnan, Leela Mohan, Velu
                  Nair, Muhammed Thariq, Mary Kristy).
                </p>
              </div>
              <div className="case-screen-card">
                <h3 className="case-sub-title">Gold Loan Renewal Flow</h3>
                <p className="case-body-text">
                  Guided two-step renewal workflow (01 Gold Item info, 02 Other Info) with
                  Ornaments/Bangles weight breakdown (76 gms Net Weight, 1,76,000.00 Total eligible
                  Amt), Customer gold ownership declaration, and Loan Details summary (15,000.00
                  at 11.7%, Receivable 15,050.00).
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="case-thank-you">
          <p className="case-thank-you-title">Thank You For Watching</p>
          <p className="case-thank-you-by">Designed by Prithivi Kannah</p>
        </footer>
      </article>
    );
  }

  return (
    <article className="case-study-page">
      <section className="case-hero">
        <img alt="" src={imgHeroBg} className="case-hero-bg" />
        <div className="case-hero-inner">
          <div className="case-hero-left">
            <button type="button" className="case-back-btn" onClick={onBack}>
              <ArrowLeftIcon className="inline-arrow-svg" />
              <span>Back to Portfolio</span>
            </button>
            <h1 className="case-hero-title">
              Clean Earth – Waste Management Scanning Application
            </h1>
            <p className="case-hero-desc">
              Designed an intuitive internal mobile scanning experience optimizing incoming waste
              transportation, truck identification, barcode scanning, and hazardous vs.
              non-hazardous container documentation for factory staff.
            </p>
            <div className="case-tags-row">
              <span className="case-tag">B2B Product</span>
              <span className="case-tag">UX Research</span>
              <span className="case-tag">UI Design &amp; Prototyping</span>
            </div>
          </div>
          <div className="case-hero-right">
            <img
              alt="Clean Earth Mockup"
              src={imgCleanEarthMockup}
              className="case-hero-mockup"
            />
          </div>
        </div>
      </section>

      <section className="case-body-card">
        <div className="case-block">
          <h2 className="case-section-title">Product Overview</h2>
          <p className="case-body-text">
            The Clean Earth Scanning Application is an internal solution designed to optimize waste
            transportation management and enhance operational efficiency within factory
            environments. The application is specifically developed for internal staff responsible
            for managing incoming waste transportation, vehicle identification, and container
            documentation.
          </p>
          <p className="case-body-text">
            The primary functionality allows factory staff to scan truck barcodes as vehicles
            arrive at the facility, identify the associated waste transportation details, and
            record container information. The application supports the tracking of both hazardous
            and non-hazardous waste materials, ensuring proper documentation and better visibility
            throughout the waste-handling process.
          </p>
        </div>

        <div className="case-block">
          <h2 className="case-section-title">Problem Definition</h2>
          <p className="case-body-text">
            Managing incoming waste transportation involves multiple operational touchpoints,
            including vehicle identification, barcode scanning, container registration, and waste
            classification. Existing manual processes can introduce repetitive tasks, increase
            administrative overhead, create data inconsistencies, and make information retrieval
            less efficient.
          </p>
          <p className="case-body-text">
            The primary UX challenge was to design an intuitive mobile experience that simplifies
            these operational workflows, minimizes unnecessary user interactions, and enables
            factory staff to complete registration tasks accurately and efficiently within a
            demanding working environment.
          </p>
        </div>

        <div className="case-block">
          <h2 className="case-section-title">UX Goals and Objectives</h2>
          <ul className="case-goals-list">
            <li>
              <strong>Streamline Vehicle Identification:</strong> Simplify truck identification
              through an intuitive barcode scanning interaction.
            </li>
            <li>
              <strong>Optimize Registration Workflow:</strong> Establish a structured process for
              capturing and managing incoming waste container details.
            </li>
            <li>
              <strong>Improve Information Classification:</strong> Provide clear visual
              differentiation between hazardous and non-hazardous waste materials.
            </li>
            <li>
              <strong>Minimize User Effort:</strong> Reduce repetitive manual data entry and
              unnecessary interaction steps.
            </li>
            <li>
              <strong>Enhance Data Accuracy:</strong> Support consistent information capture and
              reduce potential registration errors.
            </li>
            <li>
              <strong>Improve Overall Usability:</strong> Deliver an intuitive, accessible, and
              consistent mobile experience for internal operational users.
            </li>
          </ul>
        </div>

        <div className="case-block">
          <h2 className="case-section-title">UX Strategy &amp; Design Approach</h2>
          <div className="case-screens-grid">
            <div className="case-screen-card">
              <h3 className="case-sub-title">User Flow Optimization</h3>
              <p className="case-body-text">
                Established a logical task flow that guides employees through truck
                identification, barcode scanning, container information entry, and waste
                documentation.
              </p>
            </div>
            <div className="case-screen-card">
              <h3 className="case-sub-title">Mobile-First UX Design</h3>
              <p className="case-body-text">
                Adopted a mobile-first approach with touch-friendly interface elements, appropriate
                content hierarchy, readable typography, and easily accessible action controls.
              </p>
            </div>
          </div>
        </div>

        <div className="case-block">
          <h2 className="case-section-title">Design Impact &amp; Project Outcomes</h2>
          <p className="case-body-text">
            The UX design approach focused on transforming a manual and operationally intensive
            process into a structured, intuitive, and user-friendly mobile experience. By
            prioritizing workflow optimization, barcode scanning interactions, simplified data and
            clear information architecture, the application provides a more organized approach to
            truck identification and waste container documentation.
          </p>
        </div>
      </section>

      <footer className="case-thank-you">
        <p className="case-thank-you-title">Thank You For Watching</p>
        <p className="case-thank-you-by">Designed by Prithivi Kannah</p>
      </footer>
    </article>
  );
}
