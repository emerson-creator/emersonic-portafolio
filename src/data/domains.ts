export type Domain = {
  id: "backend" | "devops" | "fullstack"; // debe coincidir con los href de navigation.ts
  code: string;
  title: string;
  tagline: string;
  points: string[];
  stack: string[];
};

export const domains: Domain[] = [
  {
    id: "backend",
    code: "[BE]",
    title: "Backend",
    tagline: "APIs that stay correct when money and stock are involved",
    points: [
      "JWT authentication with access and refresh tokens, silent refresh and role-based access control.",
      "Checkout prices are computed on the server, and the payment amount comes from the stored order total.",
      "Stripe Payment Intents and webhooks confirm payments asynchronously; admins issue refunds through Stripe.",
      "Payment, order and stock updates run in one database transaction.",
      "A versioned REST API with Swagger docs, global validation and request throttling.",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "JWT"],
  },
  {
    id: "devops",
    code: "[DO]",
    title: "DevOps",
    tagline: "I run what I build: containers, pipelines and a server I set up",
    points: [
      "GitHub Actions runs lint and build on every push to main. When it passes, the pipeline builds a Docker image, pushes it to Docker Hub and deploys over SSH.",
      "Images are tagged with the Git commit SHA. A health check gates every release, and a failed one rolls back to the last good version automatically.",
      "Production runs on a Linux VPS I hardened: Nginx with Let's Encrypt HTTPS, a UFW firewall, and SSH keys only, with no root or password login.",
      "Studying for an AWS certification: load balancing, Auto Scaling, RDS and Route 53.",
    ],
    stack: ["Docker", "GitHub Actions", "Nginx", "Linux", "Kubernetes", "AWS"],
  },
  {
    id: "fullstack",
    code: "[FS]",
    title: "Fullstack",
    tagline: "From the database schema to the checkout button",
    points: [
      "A storefront on Next.js App Router, React 19 and Tailwind CSS, with cart state in Zustand and Stripe's React SDK for payments.",
      "Server-rendered pages call the API over the internal network, while the browser uses the public URL.",
      "A Next.js API route handles Stripe webhooks, and a React component subscribes to the order status over WebSockets.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "NestJS",
    ],
  },
];
