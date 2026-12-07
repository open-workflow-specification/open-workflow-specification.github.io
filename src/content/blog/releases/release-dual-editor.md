---
title: Announcing the Open Workflow Specification Dual Editor
date: 2026-12-04
description: The Dual Editor brings text and diagram editing together, with synchronized workflow views and IntelliSense.
author: Fabrizio Antonangeli
---

## From visualization to authoring

Last July, we introduced the [Open Workflow Specification Diagram Editor](https://open-workflow-specification.org/blog/releases/release-editor-mvp-100/), a first step toward making workflow definitions easier to explore and visualize. With the Dual Editor, we're taking the next step: from visualizing workflows to authoring them.

Whether you're creating a new workflow or working on an existing one, you can now edit its definition and explore its visual representation in the same place.

![Dual Editor](/img/blog/dual-editor/dual-editor-post-screen-1.png)

## Two editors, one workflow

The [Dual Editor](https://github.com/open-workflow-specification/editor/blob/main/packages/dual-editor/README.md) brings the Text Editor and the Diagram Editor together in a single component. The YAML or JSON workflow definition is the source of truth for both views, so when you add or reorder tasks in the Text Editor, the diagram updates as you work.

![Text Editor and Diagram Editor synchronization](/img/blog/dual-editor/dual-editor-post-screen-2.gif)

You can resize the two panes to focus on the view you need, using either the divider or your keyboard. The layout adapts to smaller screens, and both editors support light, dark and system color modes.

## A smarter authoring experience

The Text Editor also brings IntelliSense to Open Workflow definitions in both JSON and YAML. Context-aware suggestions and validation help you discover the specification as you write and spot errors early.

![Text Editor IntelliSense](/img/blog/dual-editor/dual-editor-post-screen-3.gif)

We'll take a closer look at the Text Editor and its IntelliSense features in an upcoming blog post. For now, we invite you to explore them as part of the Dual Editor experience.

## Built to be embedded

Like the Diagram Editor, the Dual Editor is designed to be embedded in your own applications. It is available as a React component, `@openworkflowspec/dual-editor`, and the Text Editor and Diagram Editor can also be integrated independently.

Not using React in your application? The repository includes a [Vanilla Web Component example](https://github.com/open-workflow-specification/editor/tree/main/examples/vanilla-web-component) that demonstrates how to embed the Dual Editor through a Web Component.

Our goal is to provide a shared, vendor-neutral editing experience that the Open Workflow ecosystem can build upon, rather than requiring each application to develop its own editor.

## What's next

The Dual Editor marks an important step on our [post-MVP roadmap](https://github.com/open-workflow-specification/editor/blob/main/adr/adr-shared-workflow-editor-post-mvp.md). We're continuing toward a richer visual authoring experience, where users will be able to edit tasks and eventually build and modify workflow structures directly from the diagram, while keeping the textual definition at the heart of the editor.

## Try it now

If you want to explore the source code and run the Storybook locally, clone the repository and use pnpm:

```bash
git clone https://github.com/open-workflow-specification/editor.git
cd editor

pnpm install
pnpm run build:dev
pnpm --filter @openworkflowspec/dual-editor start
```

The Storybook includes example workflows and lets you explore the editor in different scenarios.

## Get involved

The Open Workflow Editor is an open source, community-driven project. We'd love to hear about your experience with the Dual Editor, whether you're authoring workflows or integrating it into your own application.

- [Explore the source code on GitHub](https://github.com/open-workflow-specification/editor).

- [Share feedback, report issues or suggest features](https://github.com/open-workflow-specification/editor/issues).

Happy workflow authoring! 🚀
