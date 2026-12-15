---
title: "Visual Editing Arrives: Edit Workflows Directly in the Diagram"
date: 2026-12-18
author: Open Workflow Specification Team
description: The Diagram Editor now supports visual editing - modify workflow tasks directly on the canvas with schema-driven forms, validation, and full undo/redo support.
---

🎉 We're excited to announce **visual editing** for the Open Workflow Diagram Editor. You can now **edit workflow tasks directly on the canvas**, transforming the diagram from a read-only view into an interactive editing environment.

## From visualisation to authoring

When we released the Diagram Editor MVP, it focused on making workflows easier to explore and understand. Today, we're taking the next step: you can now modify workflow tasks visually, editing properties and configurations directly from the diagram.

![Visual Editing in Action](/img/blog/diagram-editor/diagram-editor-edit-demo.gif)

## What's new

### Schema-driven task editing

Click any task on the diagram, and an editing panel appears with all the properties available for that task type. Forms are automatically generated from JSON schemas, so they stay in sync with the specification as it evolves.

### Navigate nested workflows

Complex workflows often contain nested structures like `forEach` loops or `try-catch` blocks. The new drill-in component lets you navigate into these nested contexts, edit their contents, and return to the parent level-all while maintaining your place in the workflow.

### Intelligent validation

Visual editing includes workflow-level validation that highlights issues as you work:

- ✅ **Field-level highlights** - see exactly which properties have issues
- ✅ **Error counter** - track validation problems at a glance
- ✅ **Contextual display** - errors appear where they matter
- ✅ **Comprehensive coverage** - every task is validated against its schema

### Full editing control

Behind the scenes, a robust editing API powers all modifications:

- ✏️ **Update** existing task properties
- ↩️ **Undo/redo** support for all operations
- 🔒 **Read-only mode** for sharing workflows without allowing changes
- ⚠️ **Navigation guards** to prevent accidental data loss

## What's next

Visual editing is a major milestone on our journey to full visual authoring. The next step is **adding and deleting tasks directly on the canvas**, which will complete the transition from editing existing workflows to building them from scratch. Once you can create, connect, and remove tasks visually, the diagram becomes a complete authoring environment.

## Try it now

Want to try visual editing right away? Explore the [live Storybook](https://open-workflow-specification.github.io/editor/2.0.0) with interactive examples.

Visual editing is available in the latest release of `@openworkflowspec/diagram-editor`:

```bash
npm install @openworkflowspec/diagram-editor
# or
pnpm add @openworkflowspec/diagram-editor
```

Want to explore the source code and run the Storybook locally? Clone the repository:

```bash
git clone https://github.com/open-workflow-specification/editor.git
cd editor

pnpm install
pnpm run build:dev
pnpm --filter @openworkflowspec/diagram-editor start
```

The Storybook includes interactive examples that demonstrate visual editing features.

## Get involved

The Open Workflow Editor is an open source, community-driven project. We'd love to hear about your experience with visual editing, whether you're authoring workflows or integrating it into your own application.

- [Explore the source code on GitHub](https://github.com/open-workflow-specification/editor).

- [Share feedback, report issues or suggest features](https://github.com/open-workflow-specification/editor/issues).

Happy workflow authoring! 🚀