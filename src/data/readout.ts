import { profile } from "@/data/profile";

export const readout = {
  title: "[System readout]",
  sequence: "Seq 001",
  lines: [
    { label: "NAME", value: profile.name.toUpperCase() + " ALBORNOZ" },
    { label: "STATUS", value: "OPEN TO WORK" },
    { label: "STACK", value: "NESTJS, POSTGRESQL, DOCKER, CI/CD" },
    { label: "DEPLOYED", value: "PRISM STORE, ONLINE" },
    { label: "STUDYING", value: "AWS CERTIFICATION" },
  ],
};
