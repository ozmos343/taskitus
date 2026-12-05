// Static replacement for the space SDK's `actionFields` build macro.
//
// The macro read the server action schemas and produced the HTML input
// attributes for each request field (name, required, min/max length).
// These are the same values, written out by hand from the action schemas
// in api/actions.js so the page and the server can't disagree about a
// field's limits. They are spread onto controlled inputs exactly as the
// macro's output was.

export const FIELDS = {
  createStrategy: {
    name: { name: "name", minLength: 1, maxLength: 80, required: true },
    spec: {
      directives: {
        text: { name: "text", maxLength: 200 },
        svg: { name: "svg", maxLength: 20000 },
      },
      groups: {
        name: { name: "name", maxLength: 60 },
      },
    },
  },
  createPlaybook: {
    name: { name: "name", minLength: 1, maxLength: 80, required: true },
  },
} as const;
