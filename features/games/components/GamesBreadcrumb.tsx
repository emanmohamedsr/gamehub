"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const DynamicBreadcrumb = () => {
  const pathname = usePathname();

  const pathNames = pathname.split("/").filter((path) => path);

  const activeStyle = "bg-gradient-to-r from-brand-mid to-brand-dark dark:to-brand-light bg-clip-text font-black text-transparent text-lg sm:text-xl tracking-tight hidden md:inline-block";
  const linkStyle = "font-medium text-muted-foreground hover:text-brand-mid transition-colors text-lg sm:text-xl hidden md:inline-block";

  return (
    <Breadcrumb className="hidden md:block">
      <BreadcrumbList>
        <BreadcrumbItem>
          {pathNames.length === 0 ? (
            <BreadcrumbPage className={activeStyle}>Home</BreadcrumbPage>
          ) : (
            <BreadcrumbLink render={<Link href="/" />} className={linkStyle}>
              Home
            </BreadcrumbLink>
          )}
        </BreadcrumbItem>

        {pathNames.map((link, index) => {
          const href = `/${pathNames.slice(0, index + 1).join("/")}`;
          
          const isLast = index === pathNames.length - 1;
          
          const formattedText = decodeURIComponent(link)
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

          return (
            <React.Fragment key={href}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className={activeStyle}>
                    {formattedText}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={href} />} className={linkStyle}>
                    {formattedText}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default DynamicBreadcrumb;