import { ArrowUpRight, Film } from "lucide-react";
import MeridianVideoPlayer from "./MeridianVideoPlayer";
import "./meridian-construction.css";

export default function MeridianConstruction() {
  return (
    <section id="construction" className="construction-section" aria-labelledby="construction-heading">
      <div className="construction-layout">
        <div className="construction-copy">
          <p className="construction-eyebrow">
            <span aria-hidden="true" />
            Construction update · December 2026
          </p>
          <h2 id="construction-heading">See The Meridian<br />taking shape.</h2>
          <p className="construction-description">
            Pendant lights are up inside The Meridian, and crews have started
            paving the drive toward Ceitus Parkway. See the latest photos and
            a short video of the lobby below.
          </p>
          <p className="construction-film-note">
            <Film size={16} strokeWidth={1.5} aria-hidden="true" />
            A 53-second look behind the scenes
          </p>
          <div className="construction-opening">
            <div>
              <p>Opening January 2027</p>
              <span>Cape Coral, Florida</span>
            </div>
            <a href="#contact">
              Join the VIP waitlist
              <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="construction-film">
          <MeridianVideoPlayer />
          <figcaption>
            <span>The Meridian, in progress</span>
            <span>Pine Island Road</span>
          </figcaption>
        </figure>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 mt-16">
        <h3 className="text-xl text-meridian-charcoal mb-5">On site, December 21–23</h3>
        <div className="grid grid-cols-[4fr_3fr] gap-4 md:grid-cols-[1.33fr_.75fr_.5625fr_1.33fr] text-xs text-meridian-charcoal">
          <figure className="col-span-2 md:col-span-1">
            <img src="/updates/december-2026/balconies.webp" alt="Balconies and the newly paved drive in late afternoon light"
              loading="lazy" width="1280" height="960" className="w-full" />
            <figcaption className="mt-3">Apartment exterior</figcaption>
          </figure>
          <figure>
            <img src="/updates/december-2026/pendants.webp" alt="A row of globe pendants above flooring being installed"
              loading="lazy" width="960" height="1280" className="w-full" />
            <figcaption className="mt-3">New pendant lights</figcaption>
          </figure>
          <figure className="min-w-0">
            <video controls muted playsInline preload="none" poster="/updates/december-2026/lobby-poster.webp"
              src="/updates/december-2026/lobby.mp4" aria-label="Silent pan from the curved reception desk to the lobby chandelier"
              width="720" height="1280" className="w-full aspect-[9/16]" />
            <figcaption className="mt-3">Lobby · 4 sec</figcaption>
          </figure>
          <figure className="col-span-2 md:col-span-1">
            <img src="/updates/december-2026/paving.webp" alt="Fresh pavement alongside the apartments toward Ceitus Parkway"
              loading="lazy" width="1280" height="960" className="w-full" />
            <figcaption className="mt-3">Drive toward Ceitus Parkway</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
