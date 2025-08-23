import { DocsLayout, type DocsLayoutProps } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { baseOptions } from "@/app/layout.config";
import { tianditu_source } from "@/lib/source";
import { GithubInfo } from "fumadocs-ui/components/github-info";

const docsOptions: DocsLayoutProps = {
  ...baseOptions,
  tree: tianditu_source.pageTree,
  links: [{
    type: "custom",
    children: (
      <GithubInfo
        owner="liuxspro"
        repo="qgis-plugin-tianditu"
        className="lg:-mx-2"
      />
    ),
  }],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout {...docsOptions}>
      {children}
    </DocsLayout>
  );
}
