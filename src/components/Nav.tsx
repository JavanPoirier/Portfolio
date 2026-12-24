import { createSignal, For, onSettled } from 'solid-js';
import Socials from './Socials';

const items = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
/** Sections without their own menu item count towards the one above them. */
const parent: Record<string, string> = { experience: 'about', open: 'projects' };

export default function Nav() {
  const [section, setSection] = createSignal('home');
  // Contact is too short to reach mid-screen, so seeing the footer counts as being there.
  const [atEnd, setAtEnd] = createSignal(false);
  const here = () => (atEnd() ? 'contact' : section());

  onSettled(() => {
    const middle = new IntersectionObserver(
      (entries) => {
        const entry = entries.findLast((e) => e.isIntersecting);
        if (entry) setSection(parent[entry.target.id] ?? entry.target.id);
      },
      { rootMargin: '-45% 0px -50%' },
    );
    document.querySelectorAll('main > section').forEach((el) => middle.observe(el));
    const end = new IntersectionObserver((entries) => setAtEnd(entries.at(-1)!.isIntersecting));
    end.observe(document.querySelector('footer')!);
    return () => {
      middle.disconnect();
      end.disconnect();
    };
  });

  return (
    <nav aria-label="Main">
      <For each={items}>
        {(item) => (
          <a href={`#${item.id}`} class={{ on: here() === item.id }}>
            {item.label}
          </a>
        )}
      </For>
      <Socials place="top" />
    </nav>
  );
}
