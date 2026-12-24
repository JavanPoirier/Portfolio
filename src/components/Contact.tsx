import { For } from 'solid-js';
import { contacts } from '../content';
import { rise } from '../lib/motion';

export default function Contact() {
  return (
    <section id="contact" class="dark">
      <div class="tag l">
        <h2>Contact</h2>
      </div>
      <For each={contacts}>
        {(contact, i) => (
          <a href={contact.href} ref={rise(i)}>
            <span>{contact.name}</span>
            {contact.handle}
          </a>
        )}
      </For>
    </section>
  );
}
