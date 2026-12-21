import { Bluesky } from "#components/bluesky";
import { Heading } from "#components/heading";
import { Github, Globe, Mic2, Twitter } from "#components/icons";
import { Card, CardContent } from "#components/ui/card";
import { ButtonLink } from "#ui/button";

import { hosts } from "../../hosts";
import type { Host, SocialNetwork } from "../../types";

function SocialIcon({ network }: { network: SocialNetwork }) {
  switch (network) {
    case "bluesky":
      return <Bluesky className="w-4 h-4" />;
    case "twitter":
      return <Twitter className="w-4 h-4" />;
    case "github":
      return <Github className="w-4 h-4" />;
    case "website":
      return <Globe className="w-4 h-4" />;
  }
}

export default function AboutPage() {
  return (
    <main className="py-10 container max-w-[90vw] md:max-w-4xl mx-auto grow">
      <Heading level={2}>About The Bikeshed Pod</Heading>

      <Card className="mt-8">
        <CardContent className="p-8">
          <div className="prose prose-stone max-w-none">
            <p className="text-lg">
              The Bikeshed Pod is a weekly show where developers dive deep into
              the small but important details of software development that we
              all love to debate.
            </p>

            <h2 className="flex items-center gap-2 mt-8 text-lg">
              <Mic2 className="w-5 h-5" />
              About the Show
            </h2>
            <p>
              Every week, we tackle a new topic that developers can't help but
              have strong opinions about. From code formatting to naming
              conventions, from choice of tools to architectural decisions, we
              explore the reasons behind our preferences and practices.
            </p>

            <h2>The Hosts</h2>
            <ul className="grid md:grid-cols-3 gap-6 my-6 not-prose">
              <li className="rounded-2xl border-gray-100 p-4 flex flex-col">
                <div className="border-2 border-gray-300 relative grid w-32 h-32 overflow-hidden rounded-full mx-auto mb-4">
                  <img
                    className="absolute h-full w-full inset-0 text-transparent object-cover"
                    src="/matt.png"
                    alt="Matt Hamlin headshot"
                  />
                </div>

                <div className="flex flex-col flex-1">
                  <div>
                    <h3 className="font-bold">Matt Hamlin</h3>
                    <p>50 years of experience bikeshedding.</p>
                  </div>
                  <div className="mt-auto pt-4">
                    {Object.entries((hosts.matt as Host).socials).map(
                      ([network, url]) => (
                        <ButtonLink
                          variant="outline"
                          size="sm"
                          className="gap-2 w-full mb-2 last:mb-0"

                          key={network}
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {network}{" "}
                          <SocialIcon network={network as SocialNetwork} />
                        </ButtonLink>
                      ),
                    )}
                  </div>
                </div>
              </li>
              <li className="rounded-2xl border-gray-100 p-4 flex flex-col">
                <div className="border-2 border-gray-300 relative grid w-32 h-32 overflow-hidden rounded-full mx-auto mb-4">
                  <img
                    className="absolute h-full w-full inset-0 text-transparent object-cover"
                    src="/scott.png"
                    alt="Scott Kaye headshot"
                  />
                </div>
                <div className="flex flex-col flex-1">
                  <div>
                    <h3 className="font-bold">Scott Kaye</h3>
                    <p>Alacritous Pollyanna and frontend enthusiast.</p>
                  </div>
                  <div className="mt-auto pt-4">
                    {Object.entries((hosts.scott as Host).socials).map(
                      ([network, url]) => (
                        <ButtonLink
                          variant="outline"
                          size="sm"
                          className="gap-2 w-full mb-2 last:mb-0"

                          key={network}
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {network}{" "}
                          <SocialIcon network={network as SocialNetwork} />
                        </ButtonLink>
                      ),
                    )}
                  </div>
                </div>
              </li>
              <li className="rounded-2xl border-gray-100 p-4 flex flex-col">
                <div className="border-2 border-gray-300 relative grid w-32 h-32 overflow-hidden rounded-full mx-auto mb-4">
                  <img
                    className="absolute h-full w-full inset-0 text-transparent object-cover"
                    src="/dillon.jpg"
                    alt="Dillon Curry headshot"
                  />
                </div>

                <div className="flex flex-col flex-1">
                  <div>
                    <h3 className="font-bold">Dillon Curry</h3>
                    <p>Spicy take Curry.</p>
                  </div>
                  <div className="mt-auto pt-4">
                    {Object.entries((hosts.dillon as Host).socials).map(
                      ([network, url]) => (
                        <ButtonLink
                          size="sm"
                          className="gap-2 w-full mb-2 last:mb-0"

                          variant="outline"
                          key={network}
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {network}{" "}
                          <SocialIcon network={network as SocialNetwork} />
                        </ButtonLink>
                      ),
                    )}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
