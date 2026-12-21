import type { JSX } from "hono/jsx";

export function Anchor(props: JSX.IntrinsicElements["a"] & { href: string }) {
  let { href } = props;
  let isExternal = href.startsWith("http");
  return (
    <a
      className="text-link"
      {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
    >
      {props.children}
      {isExternal ? <span className="sr-only">Opens in new tab</span> : null}
    </a>
  );
}
