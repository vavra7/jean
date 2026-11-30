FROM node:lts

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH

RUN corepack enable && corepack prepare pnpm@10.34.9 --activate
RUN pnpm add -g @opencode/cli
