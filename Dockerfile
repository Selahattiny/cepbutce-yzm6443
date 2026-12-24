FROM node:24-alpine
WORKDIR /app
ENV PORT=3000 NODE_ENV=production
COPY --chown=node:node package.json server.js handler.js assets.js ./
COPY --chown=node:node public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=4s --start-period=3s --retries=3 CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node","server.js"]
