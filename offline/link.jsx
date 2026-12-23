import React from "react";
export default function Link({href,children,prefetch,replace,scroll,...props}){return <a {...props} href={href}>{children}</a>}
