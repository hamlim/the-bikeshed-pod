import type { JSX } from "hono/jsx";

export function Anchor(props: JSX.IntrinsicElements["a"] & { href: string }) {
  let { href } = props;
  let isExternal = href.startsWith("http");
  return (
    <a
      className="inline-flex items-center justify-center whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&.state-disabled]:text-gray-400 [&.state-disabled]:cursor-not-allowed text-green-700 dark:text-green-400 underline-offset-4 hover:underline focus:underline"
      {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
    >
      {props.children}
      {isExternal ? <span className="sr-only">Opens in new tab</span> : null}
    </a>
  );
}
