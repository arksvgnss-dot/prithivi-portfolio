import {
  imgImage946,
  imgColdplay,
  imgImage947,
  imgImage948,
  imgSisterApp,
  imgDubaiCars,
  imgImage950,
  imgImage951,
  imgAppleMusicIcon,
  imgPlaneIcon,
} from '../assets';

export function LifeBeyondWorkSection() {
  return (
    <section id="gallery" className="gallery-section">
      <h2 className="section-heading gallery-heading">
        <span>Life </span>
        <span className="text-accent-red-bright">Beyond Work</span>
      </h2>

      <div className="corkboard-outer" data-name="Group 1171278153">
        <div className="corkboard-wrapper" data-name="div#desk wrapper">
          <div className="corkboard-highlight-clip">
            <div className="corkboard-highlight-radial" />
          </div>
          <div className="corkboard-inset-shadow" />

          {/* 2. Lined Paper Card: Off the clock */}
          <div className="board-notepad-pos">
            <div className="board-notepad-rot">
              <div className="board-notepad-card">
                <div className="board-notepad-shadow" />
                <p className="notepad-kicker">Off the clock</p>
                <div className="notepad-h4">
                  <p className="notepad-h4-line-1">Hi, I’m Prithivi. Not</p>
                  <p className="notepad-h4-line-2">the work version.</p>
                </div>

                <p className="notepad-subhead notepad-subhead-1">Things I can’t stop doing</p>
                <ul className="notepad-list notepad-list-1">
                  <li>Life is short, Load another game</li>
                  <li>Long drives, music way too loud</li>
                  <li>Racket is my weapon</li>
                </ul>

                <p className="notepad-subhead notepad-subhead-2">When I’m not in Figma</p>
                <ul className="notepad-list notepad-list-2">
                  <li>Apple Music is on. Always.</li>
                  <li>Asking “but why?” about everything</li>
                </ul>

                <span className="pushpin pushpin-blue pushpin-notepad-pos" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="corkboard-polaroids-grid">
            {/* 1. Large Polaroid: me, probably mid-laugh */}
            <div className="board-item-1-pos">
              <div className="board-item-1-rot">
                <figure className="polaroid-lg">
                  <div className="polaroid-lg-shadow" />
                  <div className="polaroid-lg-photo-wrap">
                    <div className="polaroid-lg-photo-counter-pos">
                      <div className="polaroid-lg-photo-counter-rot">
                        <img alt="Prithivi smiling" src={imgImage946} className="polaroid-img-cover" />
                      </div>
                    </div>
                  </div>
                  <figcaption className="polaroid-lg-caption">
                    <p>me, probably mid-laugh</p>
                  </figcaption>
                  <span className="pushpin pushpin-red pushpin-lg-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>

            {/* 3. Coldplay Polaroid */}
            <div className="board-coldplay-pos">
              <div className="board-coldplay-rot">
                <figure className="polaroid-sm">
                  <div className="polaroid-sm-shadow" />
                  <div className="polaroid-sm-photo-wrap">
                    <img
                      alt="Wristbands glowing at a Coldplay stadium show"
                      src={imgColdplay}
                      className="polaroid-img-cover"
                    />
                  </div>
                  <figcaption className="polaroid-sm-caption">
                    <p className="caption-line-1">Coldplay. Best</p>
                    <p className="caption-line-2">night ever.</p>
                  </figcaption>
                  <span className="pushpin pushpin-red pushpin-sm-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>

            {/* 4. My forever driving partner */}
            <div className="board-driving-pos">
              <div className="board-driving-rot">
                <figure className="polaroid-sm">
                  <div className="polaroid-sm-shadow" />
                  <div className="polaroid-sm-photo-wrap">
                    <div className="polaroid-driving-counter-pos">
                      <div className="polaroid-driving-counter-rot">
                        <img alt="Driving partner" src={imgImage947} className="polaroid-img-cover" />
                      </div>
                    </div>
                  </div>
                  <figcaption className="polaroid-sm-caption">
                    <p className="caption-line-1">My forever</p>
                    <p className="caption-line-2">driving partner</p>
                  </figcaption>
                  <span className="pushpin pushpin-purple pushpin-sm-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>

            {/* 5. My therapist has a power button */}
            <div className="board-therapist-pos">
              <div className="board-therapist-rot">
                <figure className="polaroid-sm">
                  <div className="polaroid-sm-shadow" />
                  <div className="polaroid-sm-photo-wrap">
                    <div className="polaroid-therapist-counter-pos">
                      <div className="polaroid-therapist-counter-rot">
                        <img alt="Gaming controller" src={imgImage948} className="polaroid-img-cover" />
                      </div>
                    </div>
                  </div>
                  <figcaption className="polaroid-sm-caption polaroid-therapist-caption">
                    <p>My therapist has </p>
                    <p>a power button</p>
                  </figcaption>
                  <span className="pushpin pushpin-green pushpin-sm-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>

            {/* 7. user #1: my sister */}
            <div className="board-sister-pos">
              <div className="board-sister-rot">
                <figure className="polaroid-sm">
                  <div className="polaroid-sm-shadow" />
                  <div className="polaroid-sm-photo-wrap">
                    <img alt="User #1: my sister" src={imgSisterApp} className="polaroid-img-cover" />
                  </div>
                  <figcaption className="polaroid-sm-caption">
                    <p className="caption-line-1">user #1:</p>
                    <p className="caption-line-2">my sister</p>
                  </figcaption>
                  <span className="pushpin pushpin-blue pushpin-sm-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>

            {/* 8. I stop for cars. always. */}
            <div className="board-cars-pos">
              <div className="board-cars-rot">
                <figure className="polaroid-sm">
                  <div className="polaroid-sm-shadow" />
                  <div className="polaroid-sm-photo-wrap">
                    <img alt="Cars at night" src={imgDubaiCars} className="polaroid-img-cover" />
                  </div>
                  <figcaption className="polaroid-sm-caption">
                    <p className="caption-line-1">I stop for</p>
                    <p className="caption-line-2">cars. always.</p>
                  </figcaption>
                  <span className="pushpin pushpin-yellow pushpin-sm-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>

            {/* 9. my roommate, Veera */}
            <div className="board-veera-pos">
              <div className="board-veera-rot">
                <figure className="polaroid-md">
                  <div className="polaroid-md-shadow" />
                  <div className="polaroid-md-photo-wrap">
                    <div className="polaroid-veera-counter-pos">
                      <div className="polaroid-veera-counter-rot">
                        <div className="polaroid-veera-crop-box">
                          <img alt="My roommate, Veera" src={imgImage950} className="polaroid-veera-img" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <figcaption className="polaroid-md-caption">
                    <p className="caption-line-1">my roommate,</p>
                    <p className="caption-line-2">Veera</p>
                  </figcaption>
                  <span className="pushpin pushpin-red pushpin-md-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>

            {/* 10. Badminton, my reset button */}
            <div className="board-badminton-pos">
              <div className="board-badminton-rot">
                <figure className="polaroid-sm">
                  <div className="polaroid-sm-shadow" />
                  <div className="polaroid-sm-photo-wrap">
                    <div className="polaroid-badminton-counter-pos">
                      <div className="polaroid-badminton-counter-rot">
                        <img
                          alt="Badminton racket"
                          src={imgImage951}
                          className="polaroid-badminton-img"
                        />
                      </div>
                    </div>
                  </div>
                  <figcaption className="polaroid-sm-caption">
                    <p className="caption-line-1">Badminton, my</p>
                    <p className="caption-line-2">reset button</p>
                  </figcaption>
                  <span className="pushpin pushpin-blue pushpin-sm-pos" aria-hidden="true" />
                </figure>
              </div>
            </div>
          </div>

          {/* 6. Vinyl record: On repeat / Apple Music */}
          <div className="board-vinyl-pos">
            <div className="board-vinyl-rot">
              <div className="vinyl-wrapper">
                <div className="vinyl-disc">
                  <div className="vinyl-disc-shadow" />
                  <div className="vinyl-disc-hole" />
                </div>
                <p className="vinyl-caption">music is life</p>
                <div className="vinyl-sleeve">
                  <div className="vinyl-sleeve-shadow" />
                  <img alt="Apple Music" src={imgAppleMusicIcon} className="vinyl-apple-icon" />
                  <p className="vinyl-sleeve-title">On repeat</p>
                  <p className="vinyl-sleeve-sub">Apple Music</p>
                </div>
              </div>
            </div>
          </div>

          {/* 11. Sticky Note: My brain has 40 tabs open. */}
          <div className="board-sticky-pos">
            <div className="board-sticky-rot">
              <div className="sticky-note-card">
                <div className="sticky-note-shadow" />
                <div className="sticky-tape-wrap">
                  <div className="sticky-tape" />
                </div>
                <p className="sticky-line-1">My brain has</p>
                <p className="sticky-line-2">40 tabs open.</p>
                <div className="sticky-small">
                  <p className="sticky-small-1">Overthinker.</p>
                  <p className="sticky-small-2">Mostly curiosity.</p>
                </div>
              </div>
            </div>
          </div>

          {/* 12. Indigo Boarding Pass */}
          <div className="board-ticket-pos">
            <div className="board-ticket-rot">
              <div className="ticket-card">
                <div className="ticket-main">
                  <div className="ticket-top">
                    <span className="ticket-airline">Indigo</span>
                    <span className="ticket-type">Boarding pass</span>
                  </div>
                  <div className="ticket-route">
                    <div className="ticket-airport-left">
                      <p className="ticket-code">MAA</p>
                      <p className="ticket-city">Chennai</p>
                    </div>
                    <div className="ticket-dashed-line-wrap">
                      <div className="ticket-dashed-line" />
                    </div>
                    <div className="ticket-plane-circle">
                      <img alt="" src={imgPlaneIcon} className="ticket-plane-img" />
                    </div>
                    <div className="ticket-airport-right">
                      <p className="ticket-code">HYD</p>
                      <p className="ticket-city">Hyderabad</p>
                    </div>
                  </div>
                  <div className="ticket-meta">
                    <div className="ticket-meta-col ticket-meta-passenger">
                      <span className="ticket-meta-label">Passenger</span>
                      <span className="ticket-meta-val">Prithivi Kannah</span>
                    </div>
                    <div className="ticket-meta-col ticket-meta-seat">
                      <span className="ticket-meta-label">Seat</span>
                      <span className="ticket-meta-val">23A</span>
                    </div>
                    <div className="ticket-meta-col ticket-meta-home">
                      <span className="ticket-meta-label">Home</span>
                      <span className="ticket-meta-val">Both</span>
                    </div>
                  </div>
                </div>
                <div className="ticket-stub">
                  <div className="ticket-stub-route">MAA ⇄ HYD</div>
                  <div className="ticket-barcode" />
                </div>
                <span className="pushpin pushpin-crimson pushpin-ticket-pos" aria-hidden="true" />
              </div>
            </div>
          </div>

          <p className="board-hint-text">When i am not in design i usually make noise : )</p>
        </div>
      </div>
    </section>
  );
}
