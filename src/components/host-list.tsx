import { hosts } from "../hosts";
import type { Host } from "../types";

let networkNames: Record<string, string> = {
  bluesky: "Bluesky",
  twitter: "Twitter",
  github: "GitHub",
  website: "Website",
};

let people = [
  {
    host: hosts.matt,
    photo: "/matt.png",
    bio: "50 years of experience bikeshedding.",
  },
  {
    host: hosts.scott,
    photo: "/scott.png",
    bio: "Alacritous Pollyanna and frontend enthusiast.",
  },
  { host: hosts.dillon, photo: "/dillon.jpg", bio: "Spicy take Curry." },
] as Array<{ host: Host; photo: string; bio: string }>;

export function HostList() {
  return (
    <ul className="hosts">
      {people.map(({ host, photo, bio }) => (
        <li key={host.name}>
          <img src={photo} alt={host.name} loading="lazy" />
          <h3>{host.name}</h3>
          <p>{bio}</p>
          <p className="host-links">
            {Object.entries(host.socials).map(([network, url]) => (
              <a key={network} href={url} target="_blank" rel="noreferrer">
                {networkNames[network]}
                <span className="sr-only">
                  {" "}
                  of {host.name}, opens in new tab
                </span>
              </a>
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}
