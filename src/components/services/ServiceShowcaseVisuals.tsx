"use client";

import React from "react";
import styles from "./ServiceShowcaseVisuals.module.css";

/**
 * Service 02: High-Converting Web Development Visual
 * Layered 3D glass browser stage with real SVG telemetry, radial Lighthouse
 * ring, conversion sparkline, and depth-elevated metric cards.
 */
export function WebArchitectureVisual() {
  return (
    <div className={styles.visualContainer} aria-hidden="true">
      <div className={styles.ambientGlowBlue} />
      <div className={styles.webBackdropGrid} />

      <div className={styles.webStage}>
        <div className={styles.webScene}>
          {/* Back Glass Depth Layer (gives physical 3D thickness) */}
          <div className={styles.browserBackPlate} />

          {/* Main Elevated Browser Window */}
          <div className={styles.browserFrame}>
            {/* Top specular sheen line */}
            <div className={styles.browserTopSheen} />

            {/* Browser Top Chrome */}
            <div className={styles.browserHeader}>
              <div className={styles.windowControls}>
                <span className={`${styles.dot} ${styles.dotRed}`} />
                <span className={`${styles.dot} ${styles.dotYellow}`} />
                <span className={`${styles.dot} ${styles.dotGreen}`} />
              </div>

              <div className={styles.addressBar}>
                <svg
                  className={styles.lockSvg}
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.5 5V3.75a2.5 2.5 0 0 1 5 0V5M2.75 5h6.5c.414 0 .75.336.75.75v4c0 .414-.336.75-.75.75h-6.5A.75.75 0 0 1 2 9.75v-4C2 5.336 2.336 5 2.75 5Z"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                </svg>
                <span className={styles.addressText}>ayanai.studio/enterprise</span>
              </div>

              <div className={styles.edgeBadge}>
                <span className={styles.edgeDot} />
                <span>18ms</span>
              </div>
            </div>

            {/* Browser Viewport Content */}
            <div className={styles.browserCanvas}>
              {/* Subtle internal glass sweep */}
              <div className={styles.canvasLightSweep} />

              {/* Internal grid hairlines */}
              <div className={styles.gridOverlay}>
                <span className={styles.gridLineV} />
                <span className={styles.gridLineH} />
              </div>

              {/* Mini Site Top Nav */}
              <div className={styles.miniNav}>
                <div className={styles.miniBrand}>
                  <span className={styles.miniBrandMark} />
                  <span className={styles.miniBrandText} />
                </div>
                <div className={styles.miniNavLinks}>
                  <span className={styles.miniNavLink} />
                  <span className={styles.miniNavLink} />
                  <span className={styles.miniNavLink} />
                </div>
                <span className={styles.miniNavPill} />
              </div>

              {/* Main Preview Hero Split */}
              <div className={styles.miniHeroSplit}>
                <div className={styles.canvasHero}>
                  <div className={styles.canvasEyebrow}>
                    <span className={styles.eyebrowPulseDot} />
                    <span>CONVERSION ENGINE</span>
                  </div>
                  <div className={styles.canvasHeadingWrap}>
                    <div className={styles.canvasHeading} />
                    <div className={styles.canvasHeadingShort} />
                  </div>
                  <div className={styles.canvasSubWrap}>
                    <div className={styles.canvasSubheading} />
                    <div className={styles.canvasSubheadingShort} />
                  </div>
                  <div className={styles.canvasBtnRow}>
                    <div className={styles.canvasPrimaryBtn}>
                      <span>Launch</span>
                      <svg viewBox="0 0 12 12" fill="none" className={styles.btnArrowSvg}>
                        <path
                          d="M2.5 6h7m0 0L6.5 3m3 3-3 3"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className={styles.canvasSecondaryBtn} />
                  </div>
                </div>

                {/* Live Traffic / Funnel Sparkline Panel */}
                <div className={styles.sparkPanel}>
                  <div className={styles.sparkHeader}>
                    <span className={styles.sparkTitle}>Funnel Flow</span>
                    <span className={styles.sparkLiveTag}>LIVE</span>
                  </div>
                  <svg
                    className={styles.sparkSvg}
                    viewBox="0 0 160 88"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="webSparkFill" x1="0" y1="0" x2="0" y2="88" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.38" />
                        <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="webSparkStroke" x1="0" y1="0" x2="160" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                        <stop offset="55%" stopColor="#7DD3FC" stopOpacity="1" />
                        <stop offset="100%" stopColor="#34D399" stopOpacity="1" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="22" x2="160" y2="22" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                    <line x1="0" y1="46" x2="160" y2="46" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                    <line x1="0" y1="70" x2="160" y2="70" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                    <path
                      d="M0 74 C22 72, 34 58, 54 56 C72 54, 82 38, 104 34 C122 30, 136 16, 160 10 L160 88 L0 88 Z"
                      fill="url(#webSparkFill)"
                    />
                    <path
                      d="M0 74 C22 72, 34 58, 54 56 C72 54, 82 38, 104 34 C122 30, 136 16, 160 10"
                      stroke="url(#webSparkStroke)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="104" cy="34" r="3" fill="#38BDF8" />
                    <circle cx="154" cy="12" r="3.5" fill="#34D399" />
                    <circle cx="154" cy="12" r="7" fill="rgba(52,211,153,0.28)" />
                  </svg>
                  <div className={styles.sparkFooter}>
                    <span>Qualified</span>
                    <span className={styles.sparkDelta}>↑ 3.2×</span>
                  </div>
                </div>
              </div>

              {/* Bottom Bento Telemetry Strip */}
              <div className={styles.miniBentoRow}>
                <div className={styles.miniBentoTile}>
                  <span className={styles.miniBentoLabel}>FCP</span>
                  <span className={styles.miniBentoVal}>0.4s</span>
                </div>
                <div className={styles.miniBentoTile}>
                  <span className={styles.miniBentoLabel}>RENDER</span>
                  <span className={styles.miniBentoVal}>Edge SSR</span>
                </div>
                <div className={styles.miniBentoTile}>
                  <span className={styles.miniBentoLabel}>SECURITY</span>
                  <span className={styles.miniBentoVal}>TLS 1.3</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating 3D Card 1: Lighthouse Radial Gauge */}
          <div className={`${styles.floatingMetric} ${styles.metricSpeed}`}>
            <div className={styles.gaugeWrap}>
              <svg className={styles.gaugeSvg} viewBox="0 0 56 56">
                <defs>
                  <linearGradient id="lhRingGrad" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6EE7B7" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                <circle cx="28" cy="28" r="23" className={styles.gaugeTrack} />
                <circle cx="28" cy="28" r="23" className={styles.gaugeArc} />
              </svg>
              <span className={styles.metricVal}>99</span>
            </div>
            <div className={styles.metricLabelCol}>
              <span className={styles.metricTitle}>Lighthouse Score</span>
              <span className={styles.metricSub}>Sub-second TTI</span>
            </div>
          </div>

          {/* Floating 3D Card 2: High-Converting Lead Velocity */}
          <div className={`${styles.floatingMetric} ${styles.metricConversion}`}>
            <div className={styles.conversionHeader}>
              <span className={styles.conversionDot} />
              <span className={styles.conversionTag}>HIGH-CONVERTING</span>
            </div>
            <div className={styles.conversionMainRow}>
              <span className={styles.conversionNum}>+184%</span>
              <div className={styles.miniBars}>
                <span style={{ height: "35%" }} />
                <span style={{ height: "52%" }} />
                <span style={{ height: "48%" }} />
                <span style={{ height: "74%" }} />
                <span style={{ height: "100%" }} />
              </div>
            </div>
            <span className={styles.conversionLabel}>Lead Capture Velocity</span>
          </div>

          {/* Floating 3D Pill 3: Live Edge Deployment Status */}
          <div className={`${styles.floatingMetric} ${styles.metricDeploy}`}>
            <span className={styles.deployPulse} />
            <span className={styles.deployText}>Global Edge</span>
            <span className={styles.deploySla}>99.99%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Service 03: Local SEO Visual
 * Sculpted 3D tilted geo-radar platform with SVG compass/city-grid matrix,
 * upright beacon pin, nearby discovery pings, and elevated glass metric cards.
 */
export function LocalSeoVisual() {
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <div className={styles.visualContainer} aria-hidden="true">
      <div className={styles.ambientGlowGreen} />

      <div className={styles.seoStage}>
        <div className={styles.seoScene}>
          {/* 3D Tilted Radar Disc Platform */}
          <div className={styles.radarTiltPlane}>
            {/* Physical 3D Disc Rim Thickness */}
            <div className={styles.radarRimPlate} />

            {/* Top Radar Surface */}
            <div className={styles.radarMatrix}>
              {/* Precision SVG City Grid, Compass Ticks & Coordinates */}
              <svg
                className={styles.radarSvgOverlay}
                viewBox="0 0 380 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Subtle street/topographic map grid lines */}
                <g stroke="rgba(16, 185, 129, 0.08)" strokeWidth="1">
                  <path d="M25 140 L355 110" />
                  <path d="M30 235 L350 265" />
                  <path d="M125 25 L95 355" />
                  <path d="M255 20 L285 360" />
                  <path d="M60 75 L320 315" strokeDasharray="3 5" />
                  <path d="M315 68 L70 310" strokeDasharray="3 5" />
                </g>

                {/* Outer compass degree ticks */}
                <g transform="translate(190 190)">
                  {ticks.map((deg) => {
                    const isMajor = deg % 90 === 0;
                    const isMid = deg % 45 === 0;
                    return (
                      <line
                        key={deg}
                        x1="0"
                        y1={isMajor ? "-178" : isMid ? "-176" : "-174"}
                        x2="0"
                        y2="-185"
                        stroke={
                          isMajor
                            ? "rgba(125, 255, 50, 0.65)"
                            : "rgba(16, 185, 129, 0.28)"
                        }
                        strokeWidth={isMajor ? "1.8" : "1"}
                        transform={`rotate(${deg})`}
                      />
                    );
                  })}
                </g>

                {/* Dashed precision range circle */}
                <circle
                  cx="190"
                  cy="190"
                  r="116"
                  stroke="rgba(16, 185, 129, 0.22)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Nearby local discovery ping nodes */}
                <circle cx="132" cy="118" r="4" fill="#34D399" />
                <circle cx="132" cy="118" r="10" fill="rgba(52, 211, 153, 0.16)" />

                <circle cx="256" cy="138" r="4.5" fill="#7DFF32" />
                <circle cx="256" cy="138" r="12" fill="rgba(125, 255, 50, 0.16)" />

                <circle cx="238" cy="258" r="3.5" fill="#34D399" />
                <circle cx="238" cy="258" r="9" fill="rgba(52, 211, 153, 0.14)" />

                <circle cx="116" cy="242" r="3.5" fill="#6EE7B7" />
                <circle cx="116" cy="242" r="9" fill="rgba(110, 231, 183, 0.14)" />

                {/* Subtle signal arcs connecting nearby hubs to center */}
                <path
                  d="M190 190 Q162 152 132 118"
                  stroke="rgba(52, 211, 153, 0.35)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <path
                  d="M190 190 Q222 162 256 138"
                  stroke="rgba(125, 255, 50, 0.42)"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />
                <path
                  d="M190 190 Q152 216 116 242"
                  stroke="rgba(52, 211, 153, 0.28)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
              </svg>

              {/* Concentric Radar Rings */}
              <div className={styles.radarRingOuter} />
              <div className={styles.radarRingMid} />
              <div className={styles.radarRingInner} />

              {/* Sweeping Radar Scanner Beam */}
              <div className={styles.radarSweepLine} />

              {/* Radial Axis Coordinates */}
              <div className={styles.radarCrosshairH} />
              <div className={styles.radarCrosshairV} />

              {/* Expanding Ground Pulse Ripples */}
              <div className={styles.pinPulseRipple} />
              <div className={`${styles.pinPulseRipple} ${styles.pinPulseRippleDelay}`} />
              <div className={styles.radarCenterBase} />
            </div>
          </div>

          {/* Upright 3D Center Beacon Pin (stands above the tilted radar plane) */}
          <div className={styles.geoBeaconTower}>
            <div className={styles.beaconShaft} />
            <div className={styles.beaconPinHead}>
              <div className={styles.beaconPinCore} />
            </div>
          </div>

          {/* Elevated Glass Card 1: Top-Right #1 Map Pack Leader */}
          <div className={`${styles.seoGlassCard} ${styles.seoCardRank}`}>
            <div className={styles.seoRankBadge}>#1</div>
            <div className={styles.seoCardTextCol}>
              <span className={styles.seoCardTitle}>Map Pack Leader</span>
              <div className={styles.seoRankMeta}>
                <span className={styles.seoStars}>★★★★★</span>
                <span className={styles.seoMetaText}>Top 3</span>
              </div>
            </div>
          </div>

          {/* Elevated Glass Card 2: Top-Left Live Geo-Scan Pill */}
          <div className={`${styles.seoGlassCard} ${styles.seoCardLive}`}>
            <span className={styles.seoLiveDot} />
            <span className={styles.seoLiveText}>LIVE GEO-SCAN</span>
          </div>

          {/* Elevated Glass Card 3: Left Geo Proximity Signals */}
          <div className={`${styles.seoGlassCard} ${styles.seoCardProximity}`}>
            <div className={styles.seoIconBox}>
              <svg viewBox="0 0 16 16" fill="none" className={styles.seoSvgIcon}>
                <path
                  d="M8 14s4.5-3.9 4.5-7.25A4.5 4.5 0 0 0 3.5 6.75C3.5 10.1 8 14 8 14Z"
                  stroke="#34D399"
                  strokeWidth="1.35"
                />
                <circle cx="8" cy="6.75" r="1.5" fill="#7DFF32" />
              </svg>
            </div>
            <div className={styles.seoCardTextCol}>
              <span className={styles.seoCardTitle}>Geo Proximity</span>
              <span className={styles.seoMetaText}>15 km active radius</span>
            </div>
          </div>

          {/* Elevated Glass Card 4: Bottom-Right Citation Authority */}
          <div className={`${styles.seoGlassCard} ${styles.seoCardCitation}`}>
            <div className={styles.seoCitationHeader}>
              <div className={styles.seoIconBoxSmall}>
                <svg viewBox="0 0 16 16" fill="none" className={styles.seoSvgIconSmall}>
                  <path
                    d="M8 1.75 13 3.8v3.7c0 3.2-2.1 5.8-5 6.75-2.9-.95-5-3.55-5-6.75V3.8l5-2.05Z"
                    stroke="#34D399"
                    strokeWidth="1.3"
                  />
                  <path
                    d="m5.8 8.1 1.5 1.5 3-3.1"
                    stroke="#7DFF32"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className={styles.seoCardTitle}>Citation Match</span>
              <span className={styles.seoPctBadge}>99%</span>
            </div>
            <div className={styles.seoProgressTrack}>
              <div className={styles.seoProgressFill} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Service 04: AI Chat Assistants Visual
 * Neural Conversational Intelligence & Triage Matrix
 */
export function ChatAssistantsVisual() {
  return (
    <div className={styles.visualContainer} aria-hidden="true">
      <div className={styles.ambientGlowViolet} />
      <div className={styles.dialogueMatrix}>
        {/* Dialogue Bubble 1: Incoming Customer Inquiry */}
        <div className={styles.chatBubbleUser}>
          <div className={styles.bubbleUserAvatar}>👤</div>
          <div className={styles.bubbleUserContent}>
            <span className={styles.bubbleUserText}>
              Can you integrate with our HubSpot CRM and qualify inbound enterprise leads?
            </span>
          </div>
        </div>

        {/* Neural AI Processing Synapse Node */}
        <div className={styles.neuralSynapse}>
          <div className={styles.synapsePill}>
            <span className={styles.synapsePulse} />
            <span className={styles.synapseText}>AI Autonomous Triage &amp; Verification</span>
          </div>
        </div>

        {/* Dialogue Bubble 2: Autonomous Assistant Response */}
        <div className={styles.chatBubbleAi}>
          <div className={styles.bubbleAiAvatar}>✦</div>
          <div className={styles.bubbleAiContent}>
            <div className={styles.bubbleAiHeader}>
              <span className={styles.aiName}>AYAN ASSISTANT</span>
              <span className={styles.aiStatusBadge}>24/7 ACTIVE</span>
            </div>
            <p className={styles.bubbleAiText}>
              Yes. We sync lead parameters directly into your HubSpot pipeline, verify company criteria, and schedule executive consultations automatically.
            </p>
            <div className={styles.bubbleActionRow}>
              <span className={styles.actionPill}>✓ HubSpot Synced</span>
              <span className={styles.actionPill}>✓ Calendar Booked</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
