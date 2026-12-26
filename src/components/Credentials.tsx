import { achievements, certifications } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

interface Item {
  title: string;
  detail: string;
}

function CredentialList({ items, marker }: { items: Item[]; marker: string }) {
  return (
    <ul className="credential-list">
      {items.map((item) => (
        <li key={item.title} className="credential-item">
          <span className="credential-marker" aria-hidden="true">
            {marker}
          </span>
          <div>
            <strong className="bio-highlight">{item.title}</strong>
            <p className="credential-detail">{item.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Credentials() {
  return (
    <section id="credentials" className="container">
      <SectionTitle>Certifications</SectionTitle>
      <div className="credential-card">
        <CredentialList items={certifications} marker="🏅" />
      </div>

      <SectionTitle>Achievements</SectionTitle>
      <div className="credential-card">
        <CredentialList items={achievements} marker="🏆" />
      </div>
    </section>
  );
}
