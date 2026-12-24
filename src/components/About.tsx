import { For } from 'solid-js';
import { facts } from '../content';
import { rise } from '../lib/motion';
import FaceScan from './FaceScan';

export default function About() {
  return (
    <section id="about" class="dark">
      <div class="about">
        <FaceScan />
        <div>
          <h2>
            <mark>Javan Poirier</mark>
          </h2>
          <p class="scanned">Facial recognition data:</p>
          <dl>
            <For each={facts}>
              {([term, value]) => (
                <>
                  <dt ref={rise()}>{term}</dt>
                  <dd ref={rise()}>{value}</dd>
                </>
              )}
            </For>
          </dl>
        </div>
      </div>
    </section>
  );
}
