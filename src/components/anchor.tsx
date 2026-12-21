import type { ReactNode } from "react";

export function Anchor(props: any): ReactNode {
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
